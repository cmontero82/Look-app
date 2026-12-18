/**
 * Orquestador de renders con caché por combinación.
 * Estrategia "imagen primero":
 *   1. ¿Existe (comboHash, tipo, ángulo, luz, versión) en caché? → devolver URL.
 *   2. Si no, decidir coste/cuota → encolar SOLO los ángulos pedidos, frente primero.
 *   3. Los ángulos sin foto real del sujeto se resuelven con multivista a partir
 *      de los VTON ya generados (consistencia entre vistas).
 *   4. El 3D se reconstruye desde las vistas cacheadas, nunca desde cero.
 * La iluminación NO forma parte de la inferencia: se aplica en el visor (shader),
 * así cambiar de luz cuesta 0 y no multiplica el caché. Solo se re-renderiza
 * con luz si se pide una imagen "fotográfica" para compartir.
 */
import type { Angulo } from "@/types/domain";
import { claveRender, VERSION_PIPELINE } from "@/lib/hash";
import { almacen } from "../storage";
import { crearTrabajo } from "../jobs";
import { COSTE_EUR, decidir } from "../cost";
import type { PeticionRender, Proveedores } from "./types";

const PRIORIDAD: Angulo[] = ["frente", "perfil_izq", "perfil_der", "espalda"];

export interface EstadoRender {
  angulo: Angulo | null;
  url: string | null;
  estado: "listo" | "en_cola" | "degradado";
  motivo?: string;
}

export async function solicitarRender(p: PeticionRender, prov: Proveedores, ctx: { plan: "free" | "plus" | "pro"; rendersHoy: number; gastoMesEur: number }) {
  const angulos = p.tipo === "avatar_3d" ? [null] : [...p.angulos].sort((a, b) => PRIORIDAD.indexOf(a) - PRIORIDAD.indexOf(b));
  const resultados: EstadoRender[] = [];
  const pendientes: Array<Angulo | null> = [];

  for (const angulo of angulos) {
    const clave = claveRender(p.comboHash, p.tipo, angulo, p.tipo === "avatar_3d" ? "splat" : "webp");
    if (await almacen.get(clave)) {
      resultados.push({ angulo, url: await almacen.urlFirmada(clave), estado: "listo" });
    } else {
      pendientes.push(angulo);
    }
  }
  if (!pendientes.length) return { resultados, trabajoId: null };

  const vistasCacheadas = (await Promise.all(PRIORIDAD.map((a) => almacen.get(claveRender(p.comboHash, "vton", a))))).filter(Boolean).length;
  const d = decidir({ ...ctx, presupuestoMesEur: Number(process.env.INFERENCE_MONTHLY_BUDGET_EUR ?? 200), tipo: p.tipo, vistasCacheadas });
  if (!d.permitido) {
    for (const angulo of pendientes) resultados.push({ angulo, url: null, estado: "degradado", motivo: d.motivo });
    return { resultados, trabajoId: null };
  }

  const trabajoId = crearTrabajo(async (emitir) => {
    let hechos = 0;
    for (const angulo of pendientes) {
      emitir({ etapa: p.tipo === "avatar_3d" ? "reconstruyendo_3d" : angulo === "frente" ? "probando" : "generando_vistas", progreso: hechos / pendientes.length });
      // Aquí se cargarían sujeto, máscaras y recortes de prendas desde el almacén
      // y se llamaría a prov.vton.probar / prov.multivista.generar / prov.avatar3d.reconstruir.
      // Se omite la carga para mantener el esqueleto agnóstico de la BD.
      void prov;
      hechos++;
    }
    emitir({ etapa: "listo", progreso: 1, resultado: { comboHash: p.comboHash, version: VERSION_PIPELINE, costeEur: pendientes.length * COSTE_EUR[p.tipo] } });
  });
  for (const angulo of pendientes) resultados.push({ angulo, url: null, estado: "en_cola" });
  return { resultados, trabajoId };
}

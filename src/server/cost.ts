/**
 * Control de costes de inferencia.
 * Reglas:
 *  1. 2D por capas: coste 0, siempre disponible.
 *  2. VTON bajo demanda: primero SOLO el frente del look que el usuario mira.
 *  3. Otros ángulos: solo si el usuario gira o pulsa un acceso directo (prefetch del vecino).
 *  4. 3D: solo con acción explícita ("Ver en 360°") y si ya existen ≥3 vistas cacheadas.
 *  5. Cuota diaria por plan + presupuesto global mensual con degradación a 2D.
 */
import type { TipoRender } from "@/types/domain";

export const CUOTA_DIARIA: Record<"free" | "plus" | "pro", number> = { free: 20, plus: 150, pro: 600 };

export const COSTE_EUR: Record<TipoRender, number> = {
  capas_2d: 0,
  vton: 0.03,
  multivista: 0.02,
  avatar_3d: 0.08,
};

export interface DecisionCoste { permitido: boolean; motivo?: string; degradarA?: TipoRender }

export function decidir(opts: {
  plan: "free" | "plus" | "pro";
  rendersHoy: number;
  gastoMesEur: number;
  presupuestoMesEur: number;
  tipo: TipoRender;
  vistasCacheadas: number;
}): DecisionCoste {
  if (opts.tipo === "capas_2d") return { permitido: true };
  if (opts.gastoMesEur + COSTE_EUR[opts.tipo] > opts.presupuestoMesEur) return { permitido: false, motivo: "presupuesto", degradarA: "capas_2d" };
  if (opts.rendersHoy >= CUOTA_DIARIA[opts.plan]) return { permitido: false, motivo: "cuota", degradarA: "capas_2d" };
  if (opts.tipo === "avatar_3d" && opts.vistasCacheadas < 3) return { permitido: false, motivo: "faltan_vistas", degradarA: "multivista" };
  return { permitido: true };
}

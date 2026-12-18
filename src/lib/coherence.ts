/**
 * Asistente de coherencia visual (no intrusivo).
 * Heurísticas transparentes y explicables: no "juzga" el estilo, solo señala
 * contrastes extremos, saltos de formalidad y calzado que desentona.
 * Diseñado para poder sustituirse o complementarse con un modelo aprendido.
 */
import type { Capa, Categoria, ColorEtiqueta } from "../types/domain.ts";
import { croma, deltaE, esNeutro, tono } from "./color.ts";

export interface PrendaEvaluable {
  id: string;
  nombre: string;
  categoria: Categoria;
  capa: Capa;
  formalidad: number;
  colores: ColorEtiqueta[];
}

export type Severidad = "info" | "aviso";

export interface Observacion {
  eje: "color" | "formalidad" | "calzado";
  severidad: Severidad;
  texto: string;
  prendaIds: string[];
}

export interface InformeCoherencia {
  puntuacion: number; // 0..100
  color: number; // 0..100
  formalidad: { media: number; dispersion: number; puntuacion: number };
  calzado: number; // 0..100
  observaciones: Observacion[];
}

const principal = (p: PrendaEvaluable) => p.colores[0];

const diffTono = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

function evaluarColor(prendas: PrendaEvaluable[]): { puntuacion: number; obs: Observacion[] } {
  const obs: Observacion[] = [];
  const conColor = prendas.filter((p) => principal(p));
  if (conColor.length < 2) return { puntuacion: 100, obs };

  let puntuacion = 100;

  // 1) Demasiados acentos saturados compitiendo.
  const acentos = conColor.filter((p) => !esNeutro(principal(p)!.lab) && croma(principal(p)!.lab) > 30);
  if (acentos.length >= 3) {
    puntuacion -= 25;
    obs.push({
      eje: "color",
      severidad: "aviso",
      texto: `Hay ${acentos.length} colores intensos compitiendo. Prueba a dejar uno como protagonista y neutros alrededor.`,
      prendaIds: acentos.map((p) => p.id),
    });
  }

  // 2) Acentos con tonos que chocan (ni análogos ni complementarios).
  for (let i = 0; i < acentos.length; i++) {
    for (let j = i + 1; j < acentos.length; j++) {
      const a = principal(acentos[i]!)!, b = principal(acentos[j]!)!;
      const d = diffTono(tono(a.lab), tono(b.lab));
      if (d > 60 && d < 140) {
        puntuacion -= 10;
        obs.push({
          eje: "color",
          severidad: "info",
          texto: `${a.nombre} y ${b.nombre} no son ni análogos ni complementarios; el conjunto puede verse inquieto.`,
          prendaIds: [acentos[i]!.id, acentos[j]!.id],
        });
      }
    }
  }

  // 3) Superior e inferior casi idénticos sin ser un traje (pierde definición).
  const sup = conColor.find((p) => p.capa === "exterior") ?? conColor.find((p) => p.capa === "intermedia") ?? conColor.find((p) => p.capa === "base");
  const inf = conColor.find((p) => p.capa === "inferior");
  if (sup && inf) {
    const d = deltaE(principal(sup)!.lab, principal(inf)!.lab);
    const esTraje = sup.categoria === "americana" && inf.categoria === "pantalon_vestir";
    if (d < 8 && !esTraje) {
      puntuacion -= 12;
      obs.push({
        eje: "color",
        severidad: "info",
        texto: `${sup.nombre} y ${inf.nombre} son casi del mismo tono. Un poco más de contraste separa mejor la silueta.`,
        prendaIds: [sup.id, inf.id],
      });
    }
    // Contraste de luminosidad muy alto (blanco total vs negro total) en luz nocturna se acentúa.
    const dL = Math.abs(principal(sup)!.lab[0] - principal(inf)!.lab[0]);
    if (dL > 75) {
      obs.push({
        eje: "color",
        severidad: "info",
        texto: "Contraste de luminosidad muy marcado: comprueba el look con la luz de noche.",
        prendaIds: [sup.id, inf.id],
      });
    }
  }

  return { puntuacion: Math.max(0, puntuacion), obs };
}

function evaluarFormalidad(prendas: PrendaEvaluable[]) {
  const obs: Observacion[] = [];
  if (prendas.length === 0) return { media: 0, dispersion: 0, puntuacion: 100, obs };
  const vals = prendas.map((p) => p.formalidad);
  const media = vals.reduce((s, v) => s + v, 0) / vals.length;
  const max = Math.max(...vals), min = Math.min(...vals);
  const dispersion = max - min;
  let puntuacion = 100 - Math.max(0, dispersion - 1.5) * 25;
  if (dispersion > 2) {
    const alta = prendas.find((p) => p.formalidad === max)!;
    const baja = prendas.find((p) => p.formalidad === min)!;
    obs.push({
      eje: "formalidad",
      severidad: dispersion > 3 ? "aviso" : "info",
      texto: `${alta.nombre} es bastante más formal que ${baja.nombre}. Si es intencionado (smart casual), perfecto; si no, acércalos.`,
      prendaIds: [alta.id, baja.id],
    });
  }
  puntuacion = Math.max(0, Math.min(100, puntuacion));
  return { media, dispersion, puntuacion, obs };
}

function evaluarCalzado(prendas: PrendaEvaluable[]): { puntuacion: number; obs: Observacion[] } {
  const obs: Observacion[] = [];
  const calzado = prendas.find((p) => p.capa === "calzado");
  const resto = prendas.filter((p) => p.capa !== "calzado" && p.capa !== "accesorio");
  if (!calzado || resto.length === 0) return { puntuacion: 100, obs };

  const mediaResto = resto.reduce((s, p) => s + p.formalidad, 0) / resto.length;
  const diff = calzado.formalidad - mediaResto;
  let puntuacion = 100 - Math.max(0, Math.abs(diff) - 1) * 30;

  if (diff < -1.5) {
    obs.push({
      eje: "calzado",
      severidad: "aviso",
      texto: `${calzado.nombre} rebaja mucho el conjunto. Unos mocasines o zapatos de piel encajarían mejor.`,
      prendaIds: [calzado.id],
    });
  } else if (diff > 1.5) {
    obs.push({
      eje: "calzado",
      severidad: "info",
      texto: `${calzado.nombre} es más formal que el resto. Unas zapatillas limpias o unas botas pueden equilibrar.`,
      prendaIds: [calzado.id],
    });
  }

  // Calzado marrón con pantalón negro: combinación que suele desentonar en formal.
  const pantalon = prendas.find((p) => p.capa === "inferior");
  const cz = principal(calzado), pt = pantalon ? principal(pantalon) : undefined;
  if (cz && pt && /marrón|chocolate|camel/.test(cz.nombre) && pt.nombre === "negro" && mediaResto >= 3.5) {
    puntuacion -= 15;
    obs.push({
      eje: "calzado",
      severidad: "info",
      texto: "Calzado marrón con pantalón negro en un look formal: suele funcionar mejor con negro o con pantalón gris/azul.",
      prendaIds: [calzado.id, pantalon!.id],
    });
  }

  return { puntuacion: Math.max(0, Math.min(100, puntuacion)), obs };
}

export function evaluarLook(prendas: PrendaEvaluable[]): InformeCoherencia {
  const c = evaluarColor(prendas);
  const f = evaluarFormalidad(prendas);
  const z = evaluarCalzado(prendas);
  const puntuacion = Math.round(c.puntuacion * 0.4 + f.puntuacion * 0.35 + z.puntuacion * 0.25);
  return {
    puntuacion,
    color: Math.round(c.puntuacion),
    formalidad: { media: +f.media.toFixed(1), dispersion: +f.dispersion.toFixed(1), puntuacion: Math.round(f.puntuacion) },
    calzado: Math.round(z.puntuacion),
    observaciones: [...c.obs, ...f.obs, ...z.obs],
  };
}

/** Etiqueta humana del nivel de formalidad medio. */
export function etiquetaFormalidad(media: number): string {
  if (media < 1.8) return "Muy casual";
  if (media < 2.6) return "Casual";
  if (media < 3.4) return "Smart casual";
  if (media < 4.2) return "Business";
  return "Formal";
}

/**
 * Utilidades de color: sRGB ⇄ Lab, distancia perceptual, nombres en español
 * y extracción de colores dominantes (k-means sobre píxeles opacos).
 * Funciona igual en navegador (canvas) y en servidor (sharp → raw RGBA).
 */
import type { ColorEtiqueta } from "../types/domain.ts";

export type RGB = [number, number, number];
export type Lab = [number, number, number];

const srgbALineal = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export function rgbALab([r, g, b]: RGB): Lab {
  const R = srgbALineal(r), G = srgbALineal(g), B = srgbALineal(b);
  // D65
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

export function hexARgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbAHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}

/** ΔE CIE76: suficiente para agrupar y nombrar colores de ropa. */
export function deltaE(a: Lab, b: Lab): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

export const croma = (lab: Lab) => Math.hypot(lab[1], lab[2]);
export const tono = (lab: Lab) => ((Math.atan2(lab[2], lab[1]) * 180) / Math.PI + 360) % 360;

/** Un color es "neutro" si su croma es baja (blancos, grises, negros, beiges apagados). */
export const esNeutro = (lab: Lab) => croma(lab) < 14;

/** Paleta de nombres pensada para moda masculina/unisex básica. */
const PALETA: Array<[string, string]> = [
  ["negro", "#111111"],
  ["gris antracita", "#3a3d42"],
  ["gris", "#8a8d91"],
  ["gris claro", "#c9cbcf"],
  ["blanco", "#f7f7f5"],
  ["crudo", "#efe8d8"],
  ["beige", "#d6c3a1"],
  ["camel", "#b5835a"],
  ["marrón", "#6b4a2f"],
  ["chocolate", "#3f2a1d"],
  ["azul marino", "#1c2a48"],
  ["azul", "#2f5fa7"],
  ["azul claro", "#9cc3e6"],
  ["denim", "#4a6a8f"],
  ["verde oliva", "#5d6136"],
  ["verde botella", "#1f4434"],
  ["verde salvia", "#9caf88"],
  ["burdeos", "#6b1f2a"],
  ["rojo", "#c0322f"],
  ["rosa", "#e7a4b4"],
  ["mostaza", "#c99a2e"],
  ["amarillo", "#f0d23c"],
  ["naranja", "#e0782f"],
  ["morado", "#5a3a7a"],
  ["teja", "#a8553a"],
];
const PALETA_LAB = PALETA.map(([n, h]) => [n, rgbALab(hexARgb(h))] as const);

export function nombrarColor(rgb: RGB): string {
  const lab = rgbALab(rgb);
  let mejor = PALETA_LAB[0]!;
  let dMin = Infinity;
  for (const p of PALETA_LAB) {
    const d = deltaE(lab, p[1]);
    if (d < dMin) {
      dMin = d;
      mejor = p;
    }
  }
  return mejor[0];
}

/**
 * Colores dominantes de una imagen RGBA (Uint8ClampedArray de canvas o sharp raw).
 * Ignora píxeles transparentes (fondo eliminado). Submuestrea para ir rápido.
 */
export function coloresDominantes(rgba: Uint8ClampedArray | Uint8Array, k = 3, muestras = 4000): ColorEtiqueta[] {
  const px: RGB[] = [];
  const total = rgba.length / 4;
  const paso = Math.max(1, Math.floor(total / muestras));
  for (let i = 0; i < total; i += paso) {
    const o = i * 4;
    if ((rgba[o + 3] ?? 0) < 128) continue;
    px.push([rgba[o]!, rgba[o + 1]!, rgba[o + 2]!]);
  }
  if (px.length === 0) return [];
  const labs = px.map(rgbALab);

  // k-means++ determinista (semilla = primer píxel, luego el más lejano)
  const centros: Lab[] = [labs[0]!];
  while (centros.length < Math.min(k, labs.length)) {
    let lejos = labs[0]!, dMax = -1;
    for (const l of labs) {
      const d = Math.min(...centros.map((c) => deltaE(l, c)));
      if (d > dMax) { dMax = d; lejos = l; }
    }
    centros.push(lejos);
  }
  const asign = new Array<number>(labs.length).fill(0);
  for (let it = 0; it < 12; it++) {
    labs.forEach((l, i) => {
      let best = 0, dBest = Infinity;
      centros.forEach((c, j) => { const d = deltaE(l, c); if (d < dBest) { dBest = d; best = j; } });
      asign[i] = best;
    });
    centros.forEach((_, j) => {
      const miembros = labs.filter((_, i) => asign[i] === j);
      if (miembros.length) {
        centros[j] = [0, 1, 2].map((d) => miembros.reduce((s, m) => s + m[d]!, 0) / miembros.length) as Lab;
      }
    });
  }
  return centros
    .map((c, j) => {
      const idx = asign.map((a, i) => (a === j ? i : -1)).filter((i) => i >= 0);
      const rgbMedio = [0, 1, 2].map((d) => idx.reduce((s, i) => s + px[i]![d]!, 0) / Math.max(1, idx.length)) as RGB;
      return {
        hex: rgbAHex(rgbMedio),
        lab: c,
        nombre: nombrarColor(rgbMedio),
        proporcion: idx.length / labs.length,
      };
    })
    .filter((c) => c.proporcion > 0.04)
    .sort((a, b) => b.proporcion - a.proporcion);
}

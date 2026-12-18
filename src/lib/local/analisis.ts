/**
 * Análisis de recortes reales (sin IA): keypoints aproximados del cuerpo a partir
 * de la silueta, y anclajes de la prenda. Son el punto de partida; el usuario
 * puede afinar tamaño y posición de cada prenda.
 */
import type { AnclajesPrenda, Capa } from "../../types/domain.ts";
import type { KeypointsSujeto } from "../layers.ts";

interface Rgba { data: Uint8ClampedArray | Uint8Array; ancho: number; alto: number }

const extremosFila = (img: Rgba, y: number): [number, number] | null => {
  let a = -1, b = -1;
  const fila = Math.min(img.alto - 1, Math.max(0, Math.round(y)));
  for (let x = 0; x < img.ancho; x++) if (img.data[(fila * img.ancho + x) * 4 + 3]! > 64) { if (a < 0) a = x; b = x; }
  return a < 0 ? null : [a, b];
};

/**
 * Proporciones antropométricas medias sobre la estatura visible (cabeza a pies):
 * hombros ≈ 18% desde arriba, caderas ≈ 50%, tobillos ≈ 96%; distancia entre
 * articulaciones de hombros ≈ 21% de la estatura; la cintura de la prenda se cuadra con ≈ 18%.
 */
export function estimarKeypoints(img: Rgba): KeypointsSujeto {
  let top = 0, bottom = img.alto - 1;
  while (top < img.alto && !extremosFila(img, top)) top++;
  while (bottom > top && !extremosFila(img, bottom)) bottom--;
  const H = Math.max(1, bottom - top);
  const centroEn = (f: number) => {
    const e = extremosFila(img, top + f * H);
    return e ? (e[0] + e[1]) / 2 : img.ancho / 2;
  };
  const cx = (centroEn(0.3) + centroEn(0.45)) / 2;
  const nx = (x: number) => x / img.ancho, ny = (f: number) => (top + f * H) / img.alto;
  const hombro = 0.105 * H, cadera = 0.078 * H, tobillo = 0.033 * H;
  return {
    hombroIzq: [nx(cx - hombro), ny(0.18)],
    hombroDer: [nx(cx + hombro), ny(0.18)],
    caderaIzq: [nx(cx - cadera), ny(0.5)],
    caderaDer: [nx(cx + cadera), ny(0.5)],
    tobilloIzq: [nx(cx - tobillo), ny(0.955)],
    tobilloDer: [nx(cx + tobillo), ny(0.955)],
    aspecto: img.ancho / img.alto,
  };
}

/** Anclajes de una prenda recortada (fotografiada de frente, extendida o colgada). */
export function estimarAnclajesPrenda(img: Rgba, capa: Capa): AnclajesPrenda {
  if (capa === "inferior") {
    const e = extremosFila(img, img.alto * 0.04);
    if (!e) return {};
    return { cinturaIzq: [e[0] / img.ancho, 0.03], cinturaDer: [e[1] / img.ancho, 0.03] };
  }
  if (capa === "base" || capa === "intermedia" || capa === "exterior") {
    // Los hombros: la fila más estrecha del cuerpo cerca de arriba, antes de que salgan las mangas.
    let mejor: [number, number] | null = null, yMejor = 0.12;
    for (const f of [0.08, 0.1, 0.12, 0.14]) {
      const e = extremosFila(img, img.alto * f);
      if (e && (!mejor || e[1] - e[0] < mejor[1] - mejor[0])) { mejor = e; yMejor = f; }
    }
    if (!mejor) return {};
    const centro = (mejor[0] + mejor[1]) / 2, ancho = mejor[1] - mejor[0];
    // En prendas planas la fila superior ya incluye el hombro: los anclajes van al 80% del ancho.
    return {
      hombroIzq: [(centro - ancho * 0.4) / img.ancho, yMejor],
      hombroDer: [(centro + ancho * 0.4) / img.ancho, yMejor],
    };
  }
  return {};
}

/** Sugerencia de capa por la forma del recorte (el usuario confirma). */
export function sugerirCapa(img: Rgba): Capa {
  const aspecto = img.ancho / img.alto;
  if (aspecto > 1.6) return "calzado";
  if (aspecto < 0.62) return "inferior";
  return "base";
}

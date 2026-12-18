/**
 * Composición 2D por capas (Fase 1): coloca cada recorte de prenda sobre la foto
 * del sujeto usando keypoints del cuerpo y anclajes de la prenda.
 * Es instantáneo, sin IA, y sirve de fallback universal en todas las fases.
 */
import { ORDEN_CAPA, type AnclajesPrenda, type Capa } from "../types/domain.ts";

export type Punto = [number, number];

/** Keypoints mínimos del sujeto (normalizados 0..1 sobre su recorte). */
export interface KeypointsSujeto {
  hombroIzq: Punto;
  hombroDer: Punto;
  caderaIzq: Punto;
  caderaDer: Punto;
  tobilloIzq: Punto;
  tobilloDer: Punto;
  /** Ancho/alto de la imagen del sujeto (para convertir alturas normalizadas). */
  aspecto: number;
}

export interface CapaColocada {
  prendaId: string;
  src: string;
  capa: Capa;
  /** Caja en coordenadas normalizadas del lienzo del sujeto. */
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

const medio = (a: Punto, b: Punto): Punto => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const dist = (a: Punto, b: Punto) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Valores por defecto si la prenda aún no tiene anclajes detectados. */
const ANCLAJE_DEF: Record<Capa, Required<Pick<AnclajesPrenda, "hombroIzq" | "hombroDer">> & { alto: number }> = {
  base: { hombroIzq: [0.22, 0.12], hombroDer: [0.78, 0.12], alto: 1 },
  intermedia: { hombroIzq: [0.2, 0.12], hombroDer: [0.8, 0.12], alto: 1 },
  exterior: { hombroIzq: [0.2, 0.1], hombroDer: [0.8, 0.1], alto: 1 },
  inferior: { hombroIzq: [0.15, 0.03], hombroDer: [0.85, 0.03], alto: 1 },
  calzado: { hombroIzq: [0, 0], hombroDer: [1, 0], alto: 1 },
  accesorio: { hombroIzq: [0, 0], hombroDer: [1, 0], alto: 1 },
};

export function colocarPrenda(
  kp: KeypointsSujeto,
  capa: Capa,
  aspecto: number, // ancho/alto del recorte de la prenda
  anclajes: AnclajesPrenda = {},
  ajuste = { escala: 1, dx: 0, dy: 0 },
): Omit<CapaColocada, "prendaId" | "src" | "capa" | "z"> {
  const def = ANCLAJE_DEF[capa];
  // Alto normalizado (fracción del alto del sujeto) de una prenda de ancho normalizado w.
  const altoN = (w: number) => (w * kp.aspecto) / aspecto;
  let w: number, x: number, y: number;

  if (capa === "inferior") {
    // Cintura de la prenda → caderas del sujeto; largo → tobillos.
    const anchoCadera = dist(kp.caderaIzq, kp.caderaDer) * 1.15;
    const ci = anclajes.cinturaIzq ?? def.hombroIzq;
    const cd = anclajes.cinturaDer ?? def.hombroDer;
    w = anchoCadera / Math.max(0.1, cd[0] - ci[0]);
    const cad = medio(kp.caderaIzq, kp.caderaDer);
    x = cad[0] - w * ((ci[0] + cd[0]) / 2);
    y = cad[1] - 0.02 - altoN(w) * ci[1];
  } else if (capa === "calzado") {
    const tob = medio(kp.tobilloIzq, kp.tobilloDer);
    w = dist(kp.tobilloIzq, kp.tobilloDer) * 2.4 + 0.08;
    x = tob[0] - w / 2;
    y = tob[1] - altoN(w) * 0.25;
  } else {
    const hi = anclajes.hombroIzq ?? def.hombroIzq;
    const hd = anclajes.hombroDer ?? def.hombroDer;
    const anchoHombros = dist(kp.hombroIzq, kp.hombroDer);
    const holgura = capa === "exterior" ? 1.12 : capa === "intermedia" ? 1.06 : 1.0;
    w = (anchoHombros * holgura) / Math.max(0.1, hd[0] - hi[0]);
    const hom = medio(kp.hombroIzq, kp.hombroDer);
    x = hom[0] - w * ((hi[0] + hd[0]) / 2);
    y = hom[1] - altoN(w) * ((hi[1] + hd[1]) / 2);
  }

  w *= ajuste.escala;
  return { x: x + ajuste.dx, y: y + ajuste.dy, w, h: altoN(w) };
}

/** Orden de dibujo. La camisa "por fuera" sube por encima del pantalón. */
export function zCapa(capa: Capa, estilo?: string): number {
  if (capa === "base" && estilo === "por_dentro") return ORDEN_CAPA.inferior - 1;
  return ORDEN_CAPA[capa];
}

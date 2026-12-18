"use client";
/**
 * Compone, en un canvas, la vista de un look para un ángulo dado.
 * - Fase 1: a partir de recortes 2D (frente) se generan pseudo-vistas
 *   (perfil = proyección comprimida, espalda = espejo atenuado).
 * - Fase 2+: esta función se sustituye por las imágenes VTON/multivista
 *   del caché de renders; el visor no cambia.
 */
import type { Angulo, ItemLook } from "@/types/domain";
import { colocarPrenda, zCapa, type KeypointsSujeto } from "@/lib/layers";
import { prendaPorId } from "@/store/armario";

const cacheImg = new Map<string, Promise<HTMLImageElement>>();
export function cargarImagen(src: string): Promise<HTMLImageElement> {
  let p = cacheImg.get(src);
  if (!p) {
    p = new Promise((ok, ko) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => ok(img);
      img.onerror = ko;
      img.src = src;
    });
    cacheImg.set(src, p);
  }
  return p;
}

export interface EntradaComposicion {
  sujetoSrc: string;
  sujetoAspecto: number;
  keypoints: KeypointsSujeto;
  items: ItemLook[];
  angulo: Angulo;
  altoPx?: number;
}

export async function componerVista(e: EntradaComposicion): Promise<HTMLCanvasElement> {
  const alto = e.altoPx ?? 1200;
  const ancho = Math.round(alto * e.sujetoAspecto);
  const c = document.createElement("canvas");
  c.width = ancho;
  c.height = alto;
  const ctx = c.getContext("2d")!;

  const perfil = e.angulo === "perfil_izq" || e.angulo === "perfil_der";
  const espalda = e.angulo === "espalda";
  ctx.save();
  if (perfil) {
    // Proyección lateral aproximada: el torso se ve ~55% de ancho.
    ctx.translate(ancho / 2, 0);
    ctx.scale(e.angulo === "perfil_izq" ? 0.55 : -0.55, 1);
    ctx.translate(-ancho / 2, 0);
  } else if (espalda) {
    ctx.translate(ancho, 0);
    ctx.scale(-1, 1);
  }

  const sujeto = await cargarImagen(e.sujetoSrc);
  ctx.drawImage(sujeto, 0, 0, ancho, alto);

  const capas = e.items
    .filter((i) => i.visible)
    .map((i) => ({ i, p: prendaPorId(i.prendaId) }))
    .filter((x): x is { i: ItemLook; p: NonNullable<ReturnType<typeof prendaPorId>> } => Boolean(x.p))
    .sort((a, b) => zCapa(a.p.capa, a.i.estilo) - zCapa(b.p.capa, b.i.estilo));

  for (const { i, p } of capas) {
    const img = await cargarImagen(p.traseraKey && espalda ? p.traseraKey : p.recorteKey);
    const caja = colocarPrenda(e.keypoints, p.capa, p.forma.aspecto, p.anclajes, i.ajuste ?? p.ajusteBase);
    if (espalda && !p.traseraKey) ctx.filter = "brightness(0.9)";
    ctx.drawImage(img, caja.x * ancho, caja.y * alto, caja.w * ancho, caja.h * alto);
    ctx.filter = "none";
  }
  ctx.restore();
  return c;
}

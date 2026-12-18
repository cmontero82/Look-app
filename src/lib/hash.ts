/**
 * Clave de caché de renders.
 * Dos combinaciones visualmente idénticas deben producir el mismo hash,
 * da igual el orden en que el usuario añadió las prendas o en qué Look viven.
 */
import type { Angulo, Iluminacion, ItemLook, TipoRender } from "../types/domain.ts";

export const VERSION_PIPELINE = "2026.12-p1";

export interface EntradaCombo {
  perfilId: string;
  items: ItemLook[];
  iluminacion: Iluminacion;
  versionPipeline?: string;
}

/** Serialización canónica: solo lo que cambia el píxel final. */
export function canonicalizarCombo(e: EntradaCombo): string {
  const visibles = e.items
    .filter((i) => i.visible)
    .map((i) => `${i.prendaId}:${i.estilo ?? "-"}`)
    .sort();
  return [e.versionPipeline ?? VERSION_PIPELINE, e.perfilId, e.iluminacion, ...visibles].join("|");
}

export async function sha256Hex(texto: string): Promise<string> {
  const datos = new TextEncoder().encode(texto);
  const buf = await crypto.subtle.digest("SHA-256", datos);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Hash de 20 hex (80 bits): suficiente para un caché y corto en URLs. */
export async function comboHash(e: EntradaCombo): Promise<string> {
  return (await sha256Hex(canonicalizarCombo(e))).slice(0, 20);
}

/** Clave de objeto en el bucket para un render concreto. */
export function claveRender(
  hash: string,
  tipo: TipoRender,
  angulo: Angulo | null,
  formato: "webp" | "png" | "splat" | "glb" = "webp",
): string {
  return `renders/${hash.slice(0, 2)}/${hash}/${tipo}${angulo ? `-${angulo}` : ""}.${formato}`;
}

/**
 * Hash de prenda para deduplicar capturas de tienda: la misma imagen de producto
 * capturada dos veces no se vuelve a procesar.
 */
export async function hashImagen(bytes: ArrayBuffer): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 24);
}

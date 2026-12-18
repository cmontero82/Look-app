/**
 * Normalización de color y luz de prendas (sin IA, determinista, rápida):
 * 1) Balance de blancos "gray-world" solo sobre píxeles de la prenda (alfa > 0),
 *    limitado para no destruir prendas de color intenso.
 * 2) Corrección de exposición hacia una luminancia media objetivo.
 * 3) Recorte al bounding box del alfa + margen, y lienzo cuadrado de 1024 px.
 */
import sharp from "sharp";
import type { ImagenRGBA } from "./types";

export function balanceBlancos(img: ImagenRGBA, fuerza = 0.6): ImagenRGBA {
  const d = img.data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3]! < 200) continue;
    r += d[i]!; g += d[i + 1]!; b += d[i + 2]!; n++;
  }
  if (!n) return img;
  r /= n; g /= n; b /= n;
  const gris = (r + g + b) / 3;
  // Ganancias limitadas a ±15% para no "agrisar" una prenda roja.
  const lim = (x: number) => Math.min(1.15, Math.max(0.87, x));
  const gr = lim(1 + (gris / r - 1) * fuerza), gg = lim(1 + (gris / g - 1) * fuerza), gb = lim(1 + (gris / b - 1) * fuerza);
  const objetivo = 128, expo = Math.min(1.25, Math.max(0.8, 1 + ((objetivo - gris) / gris) * 0.35));
  const out = Buffer.from(d);
  for (let i = 0; i < out.length; i += 4) {
    out[i] = Math.min(255, out[i]! * gr * expo);
    out[i + 1] = Math.min(255, out[i + 1]! * gg * expo);
    out[i + 2] = Math.min(255, out[i + 2]! * gb * expo);
  }
  return { ...img, data: out };
}

/** Recorta al contenido opaco y centra en un lienzo cuadrado transparente ("vista de producto"). */
export async function vistaProducto(img: ImagenRGBA, lado = 1024, margen = 0.06): Promise<{ png: Buffer; rgba: ImagenRGBA }> {
  let x0 = img.ancho, y0 = img.alto, x1 = 0, y1 = 0;
  for (let y = 0; y < img.alto; y++)
    for (let x = 0; x < img.ancho; x++)
      if (img.data[(y * img.ancho + x) * 4 + 3]! > 16) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
  if (x1 <= x0 || y1 <= y0) throw new Error("No se detectó prenda en la imagen");
  const recorte = sharp(img.data, { raw: { width: img.ancho, height: img.alto, channels: 4 } }).extract({
    left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1,
  });
  const interior = Math.round(lado * (1 - 2 * margen));
  const { data, info } = await recorte
    .resize(interior, interior, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: Math.round(lado * margen), bottom: lado - interior - Math.round(lado * margen), left: Math.round(lado * margen), right: lado - interior - Math.round(lado * margen), background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = { data, ancho: info.width, alto: info.height };
  const png = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 92, alphaQuality: 100 }).toBuffer();
  return { png, rgba };
}

/** Anclajes aproximados de una prenda superior/inferior a partir de su silueta alfa. */
export function estimarAnclajes(img: ImagenRGBA, capa: string): Record<string, [number, number]> {
  const filaAncho = (yFrac: number): [number, number] => {
    const y = Math.min(img.alto - 1, Math.round(yFrac * img.alto));
    let a = -1, b = -1;
    for (let x = 0; x < img.ancho; x++) if (img.data[(y * img.ancho + x) * 4 + 3]! > 64) { if (a < 0) a = x; b = x; }
    return [a / img.ancho, b / img.ancho];
  };
  if (capa === "inferior") {
    const [a, b] = filaAncho(0.12);
    return { cinturaIzq: [a, 0.1], cinturaDer: [b, 0.1] };
  }
  if (capa === "base" || capa === "intermedia" || capa === "exterior") {
    // Los hombros están donde la silueta del cuerpo (sin mangas) es más estrecha cerca de arriba.
    const [a, b] = filaAncho(0.14);
    const ancho = b - a, centro = (a + b) / 2;
    return { hombroIzq: [centro - ancho * 0.3, 0.14], hombroDer: [centro + ancho * 0.3, 0.14] };
  }
  return {};
}

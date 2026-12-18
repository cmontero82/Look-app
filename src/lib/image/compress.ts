/**
 * Compresión previa en cliente (privacidad + coste + latencia).
 * - Reescala al lado largo indicado (2048 px para el sujeto, 1536 para prendas).
 * - Re-codifica a WebP/JPEG, lo que además elimina metadatos EXIF (GPS incluido).
 * - Respeta la orientación EXIF gracias a createImageBitmap({ imageOrientation: "from-image" }).
 */
export interface OpcionesCompresion {
  ladoLargo?: number;
  calidad?: number; // 0..1
  formato?: "image/webp" | "image/jpeg";
}

export interface ImagenComprimida {
  blob: Blob;
  ancho: number;
  alto: number;
  bytesOriginal: number;
}

export async function comprimirImagen(
  archivo: Blob,
  { ladoLargo = 2048, calidad = 0.86, formato = "image/webp" }: OpcionesCompresion = {},
): Promise<ImagenComprimida> {
  const bmp = await createImageBitmap(archivo, { imageOrientation: "from-image" });
  const escala = Math.min(1, ladoLargo / Math.max(bmp.width, bmp.height));
  const ancho = Math.round(bmp.width * escala);
  const alto = Math.round(bmp.height * escala);

  const lienzo: OffscreenCanvas | HTMLCanvasElement =
    typeof OffscreenCanvas !== "undefined"
      ? new OffscreenCanvas(ancho, alto)
      : Object.assign(document.createElement("canvas"), { width: ancho, height: alto });
  const ctx = lienzo.getContext("2d") as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) throw new Error("Canvas 2D no disponible");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bmp, 0, 0, ancho, alto);
  bmp.close();

  const blob =
    lienzo instanceof HTMLCanvasElement
      ? await new Promise<Blob>((ok, ko) => lienzo.toBlob((b) => (b ? ok(b) : ko(new Error("toBlob falló"))), formato, calidad))
      : await lienzo.convertToBlob({ type: formato, quality: calidad });

  return { blob, ancho, alto, bytesOriginal: archivo.size };
}

/** Recorta una región (coordenadas normalizadas 0..1) de una imagen, p. ej. una captura de tienda. */
export async function recortarRegion(
  archivo: Blob,
  caja: { x: number; y: number; w: number; h: number },
  formato: "image/webp" | "image/png" = "image/webp",
): Promise<Blob> {
  const bmp = await createImageBitmap(archivo);
  const sx = Math.round(caja.x * bmp.width), sy = Math.round(caja.y * bmp.height);
  const sw = Math.round(caja.w * bmp.width), sh = Math.round(caja.h * bmp.height);
  const c = new OffscreenCanvas(sw, sh);
  c.getContext("2d")!.drawImage(bmp, sx, sy, sw, sh, 0, 0, sw, sh);
  bmp.close();
  return c.convertToBlob({ type: formato, quality: 0.92 });
}

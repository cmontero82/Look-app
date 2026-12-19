"use client";
/**
 * Recorte en el navegador: quita el fondo con un modelo de IA que se ejecuta en
 * el propio dispositivo (la imagen no sale del móvil). El modelo (~40 MB) se
 * descarga la primera vez y queda en caché. Si no se puede cargar, se usa un
 * recorte por color de fondo, válido para fondos lisos.
 */
import { comprimirImagen } from "@/lib/image/compress";

export type ProgresoRecorte = (texto: string, fraccion: number) => void;

/** Decodifica a canvas; con ancho/alto fijos se ajusta a ese tamaño exacto (para casar original y recorte). */
export async function aCanvas(blob: Blob, ancho?: number, alto?: number, ladoMax = 1600) {
  const bmp = await createImageBitmap(blob, { imageOrientation: "from-image" });
  const e = Math.min(1, ladoMax / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = ancho ?? Math.round(bmp.width * e);
  c.height = alto ?? Math.round(bmp.height * e);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}

/** Fallback: elimina un fondo liso por distancia de color a la mediana del borde. */
function quitarFondoLiso(c: HTMLCanvasElement) {
  const ctx = c.getContext("2d")!;
  const img = ctx.getImageData(0, 0, c.width, c.height);
  const d = img.data, w = c.width, h = c.height;
  const m: number[][] = [];
  for (let x = 0; x < w; x += 3) m.push([d[x * 4]!, d[x * 4 + 1]!, d[x * 4 + 2]!], [d[((h - 1) * w + x) * 4]!, d[((h - 1) * w + x) * 4 + 1]!, d[((h - 1) * w + x) * 4 + 2]!]);
  for (let y = 0; y < h; y += 3) m.push([d[y * w * 4]!, d[y * w * 4 + 1]!, d[y * w * 4 + 2]!], [d[(y * w + w - 1) * 4]!, d[(y * w + w - 1) * 4 + 1]!, d[(y * w + w - 1) * 4 + 2]!]);
  const med = [0, 1, 2].map((k) => m.map((p) => p[k]!).sort((a, b) => a - b)[m.length >> 1]!);
  for (let i = 0; i < d.length; i += 4) {
    const dist = Math.hypot(d[i]! - med[0]!, d[i + 1]! - med[1]!, d[i + 2]! - med[2]!);
    d[i + 3] = dist < 22 ? 0 : dist > 48 ? 255 : Math.round(((dist - 22) / 26) * 255);
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export async function quitarFondo(archivo: Blob, progreso: ProgresoRecorte): Promise<{ canvas: HTMLCanvasElement; original: HTMLCanvasElement; metodo: "ia" | "color" }> {
  progreso("Preparando imagen", 0.05);
  const { blob } = await comprimirImagen(archivo, { ladoLargo: 1600, formato: "image/jpeg", calidad: 0.92 });
  try {
    const { removeBackground } = await import("@imgly/background-removal");
    const salida = await removeBackground(blob, {
      model: "isnet_quint8",
      output: { format: "image/png" },
      progress: (clave, actual, total) => {
        if (clave.startsWith("fetch")) progreso("Descargando el modelo de recorte (solo la primera vez)", 0.1 + 0.5 * (total ? actual / total : 0));
        else progreso("Quitando el fondo", 0.7);
      },
    });
    progreso("Limpiando bordes", 0.9);
    const canvas = await aCanvas(salida);
    return { canvas, original: await aCanvas(blob, canvas.width, canvas.height), metodo: "ia" };
  } catch (e) {
    console.warn("Recorte con IA no disponible, uso recorte por color", e);
    progreso("Quitando el fondo (modo básico)", 0.7);
    const original = await aCanvas(blob);
    const canvas = await aCanvas(blob);
    return { canvas: quitarFondoLiso(canvas), original, metodo: "color" };
  }
}

/** Recorta al contenido opaco con un margen. Devuelve null si casi no queda nada. */
export function recortarAContenido(c: HTMLCanvasElement, margen = 0.03): HTMLCanvasElement | null {
  const { width: w, height: h } = c;
  const d = c.getContext("2d")!.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (d[(y * w + x) * 4 + 3]! > 24) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (n < w * h * 0.01 || x1 < 0) return null;
  const mx = Math.round((x1 - x0) * margen), my = Math.round((y1 - y0) * margen);
  x0 = Math.max(0, x0 - mx); y0 = Math.max(0, y0 - my); x1 = Math.min(w - 1, x1 + mx); y1 = Math.min(h - 1, y1 + my);
  const o = document.createElement("canvas");
  o.width = x1 - x0 + 1;
  o.height = y1 - y0 + 1;
  o.getContext("2d")!.drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return o;
}

export const canvasABlob = (c: HTMLCanvasElement, tipo = "image/webp", calidad = 0.92) =>
  new Promise<Blob>((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error("No se pudo codificar la imagen"))), tipo, calidad));

/**
 * Quita las motas sueltas que deja el recorte (trocitos de fondo aislados):
 * conserva solo las zonas conectadas de al menos el 2 % de la mayor.
 * Sin esto, una mota en una esquina hace que el encuadre quede lejísimos.
 */
export function limpiarMotas(c: HTMLCanvasElement, umbral = 0.02): number {
  const { width: w, height: h } = c;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const etiqueta = new Int32Array(w * h);
  const areas: number[] = [0];
  const pila = new Int32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    if (etiqueta[i] || d[i * 4 + 3]! <= 24) continue;
    const id = areas.length;
    let n = 0, sp = 0;
    pila[sp++] = i; etiqueta[i] = id;
    while (sp) {
      const k = pila[--sp]!; n++;
      const x = k % w;
      if (x > 0 && !etiqueta[k - 1] && d[(k - 1) * 4 + 3]! > 24) { etiqueta[k - 1] = id; pila[sp++] = k - 1; }
      if (x < w - 1 && !etiqueta[k + 1] && d[(k + 1) * 4 + 3]! > 24) { etiqueta[k + 1] = id; pila[sp++] = k + 1; }
      if (k >= w && !etiqueta[k - w] && d[(k - w) * 4 + 3]! > 24) { etiqueta[k - w] = id; pila[sp++] = k - w; }
      if (k < w * (h - 1) && !etiqueta[k + w] && d[(k + w) * 4 + 3]! > 24) { etiqueta[k + w] = id; pila[sp++] = k + w; }
    }
    areas.push(n);
  }
  const mayor = Math.max(0, ...areas);
  if (!mayor) return 0;
  let quitados = 0;
  for (let i = 0; i < w * h; i++) {
    const id = etiqueta[i]!;
    if (id && areas[id]! < mayor * umbral) { d[i * 4 + 3] = 0; quitados++; }
    else if (!id && d[i * 4 + 3]! > 0) d[i * 4 + 3] = 0; // restos casi transparentes
  }
  ctx.putImageData(img, 0, 0);
  return quitados;
}

/** Recorta recorte y original a la zona con contenido (más un margen) para editar de cerca. */
export function encuadrar(recorte: HTMLCanvasElement, original: HTMLCanvasElement, margen = 0.06) {
  const { width: w, height: h } = recorte;
  const d = recorte.getContext("2d", { willReadFrequently: true })!.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3]! > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return { recorte, original };
  const m = Math.round(Math.max(x1 - x0, y1 - y0) * margen);
  x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(h - 1, y1 + m);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const cortar = (src: HTMLCanvasElement) => {
    const c = document.createElement("canvas");
    c.width = cw; c.height = ch;
    c.getContext("2d")!.drawImage(src, x0, y0, cw, ch, 0, 0, cw, ch);
    return c;
  };
  return { recorte: cortar(recorte), original: cortar(original) };
}

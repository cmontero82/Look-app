"use client";
import type { ItemLook } from "@/types/domain";
import { KEYPOINTS_MANIQUI, SUJETO_ASPECTO, maniqui } from "@/lib/demo";
import { componerVista } from "@/components/viewer/compose";

/** Obtiene la imagen actual de un visor (canvas WebGL) o compone la vista frontal. */
async function imagenDeVisor(raiz: HTMLElement | null, items: ItemLook[]): Promise<CanvasImageSource & { width: number; height: number }> {
  const gl = raiz?.querySelector("canvas");
  if (gl) return gl;
  return componerVista({ sujetoSrc: maniqui(), sujetoAspecto: SUJETO_ASPECTO, keypoints: KEYPOINTS_MANIQUI, items, angulo: "frente" });
}

/** Genera una captura A | B lista para compartir (Web Share API o descarga). */
export async function compartirComparativa(opts: {
  raizA: HTMLElement | null;
  raizB: HTMLElement | null;
  itemsA: ItemLook[];
  itemsB: ItemLook[];
  nombreA: string;
  nombreB: string;
}) {
  const [a, b] = await Promise.all([imagenDeVisor(opts.raizA, opts.itemsA), imagenDeVisor(opts.raizB, opts.itemsB)]);
  const alto = 1200, celda = 720, pad = 48;
  const c = document.createElement("canvas");
  c.width = celda * 2 + pad * 3;
  c.height = alto + pad * 2 + 64;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f5f5f7";
  ctx.fillRect(0, 0, c.width, c.height);
  [a, b].forEach((img, i) => {
    const x0 = pad + i * (celda + pad);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(x0, pad, celda, alto, 28);
    ctx.fill();
    const s = Math.min(celda / img.width, (alto - 40) / img.height);
    ctx.drawImage(img, x0 + (celda - img.width * s) / 2, pad + 20, img.width * s, img.height * s);
    ctx.fillStyle = "#1d1d1f";
    ctx.font = "600 28px -apple-system, Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(i === 0 ? opts.nombreA : opts.nombreB, x0 + celda / 2, alto + pad + 44);
  });
  const blob = await new Promise<Blob>((ok) => c.toBlob((x) => ok(x!), "image/png"));
  const archivo = new File([blob], "looks-comparativa.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [archivo] })) {
    await navigator.share({ files: [archivo], title: "¿A o B?" });
  } else {
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement("a"), { href: url, download: archivo.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
}

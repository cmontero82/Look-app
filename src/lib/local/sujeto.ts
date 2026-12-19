"use client";
/** Guarda un recorte como «tu foto»: encuadra, estima hombros/caderas/tobillos y lo persiste. */
import { canvasABlob, limpiarMotas, recortarAContenido } from "@/lib/local/recorte";
import { estimarKeypoints } from "@/lib/local/analisis";
import { useArmario } from "@/store/armario";

/** Devuelve un aviso si la foto no parece de cuerpo entero. */
export async function guardarRecorteComoSujeto(recorte: HTMLCanvasElement, original?: HTMLCanvasElement): Promise<string | null> {
  limpiarMotas(recorte);
  const limpio = recortarAContenido(recorte, 0.03);
  if (!limpio) throw new Error("No ha quedado nada de la foto. Pulsa Deshacer o Recuperar.");
  const ctx = limpio.getContext("2d")!;
  const rgba = { data: ctx.getImageData(0, 0, limpio.width, limpio.height).data, ancho: limpio.width, alto: limpio.height };
  const aspecto = limpio.width / limpio.height;
  await useArmario.getState().guardarSujeto({
    imagen: await canvasABlob(limpio, "image/webp", 0.94),
    aspecto,
    keypoints: estimarKeypoints(rgba),
    original: original ? await canvasABlob(original, "image/jpeg", 0.92) : undefined,
    recorteCompleto: await canvasABlob(recorte, "image/png"),
  });
  return aspecto > 0.75 ? "La foto no parece de cuerpo entero. Para que la ropa encaje, sal de la cabeza a los pies." : null;
}

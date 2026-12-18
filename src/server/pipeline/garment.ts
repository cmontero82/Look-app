/**
 * Pipeline de prenda (foto propia o captura de tienda):
 *   decodificar → detectar (captura) → segmentar + matting → normalizar luz
 *   → vista de producto 1024² → clasificar → colores → anclajes → guardar
 */
import sharp from "sharp";
import { CAPA_POR_CATEGORIA } from "@/types/domain";
import { coloresDominantes } from "@/lib/color";
import { balanceBlancos, estimarAnclajes, vistaProducto } from "./normalize";
import type { ImagenRGBA, Progreso, Proveedores, ResultadoPrenda } from "./types";

export async function decodificar(buf: Buffer, ladoMax = 1536): Promise<ImagenRGBA> {
  const { data, info } = await sharp(buf).rotate().resize(ladoMax, ladoMax, { fit: "inside", withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, ancho: info.width, alto: info.height };
}

export async function procesarPrenda(
  buf: Buffer,
  fuente: "foto" | "captura" | "url",
  prov: Proveedores,
  progreso: Progreso,
): Promise<ResultadoPrenda> {
  const img = await decodificar(buf);

  progreso("segmentando", 0.15);
  // En capturas: el detector elige la caja de la prenda principal (descarta modelo, UI, texto).
  let caja = { x: 0, y: 0, w: 1, h: 1 };
  if (fuente !== "foto") {
    const cands = await prov.prenda.detectar(img);
    const mejor = cands.sort((a, b) => b.confianza * b.caja.w * b.caja.h - a.confianza * a.caja.w * a.caja.h)[0];
    if (mejor) caja = mejor.caja;
  }
  const recorte = await prov.prenda.segmentar(img, caja);

  progreso("normalizando", 0.45);
  const normal = balanceBlancos(recorte);
  const { png, rgba } = await vistaProducto(normal);

  progreso("clasificando", 0.7);
  const cls = await prov.clasificador.clasificar(rgba);
  const colores = coloresDominantes(rgba.data, 3);
  const capa = CAPA_POR_CATEGORIA[cls.categoria];
  const anclajes = estimarAnclajes(rgba, capa);

  const mascaraPng = await sharp(rgba.data, { raw: { width: rgba.ancho, height: rgba.alto, channels: 4 } })
    .extractChannel("alpha")
    .png()
    .toBuffer();

  return { categoria: cls.categoria, patron: cls.patron, colores, recortePng: png, mascaraPng, anclajes };
}

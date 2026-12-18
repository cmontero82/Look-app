import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { ANGULOS } from "@/types/domain";
import { almacen } from "@/server/storage";
import { crearTrabajo } from "@/server/jobs";
import { proveedores } from "@/server/pipeline/providers";
import { decodificar } from "@/server/pipeline/garment";
import sharp from "sharp";

export const runtime = "nodejs";

/** Crea el gemelo digital: segmenta cada ángulo, guarda recorte + máscara de protección. */
export async function POST(req: Request) {
  const form = await req.formData();
  const usuarioId = "demo";
  const perfilId = nanoid(12);
  const autoBorrar = form.get("autoBorrarOriginales") !== "false";
  const fotos: Array<[string, Buffer]> = [];
  for (const a of ANGULOS) {
    const f = form.get(a);
    if (f instanceof Blob) fotos.push([a, Buffer.from(await f.arrayBuffer())]);
  }
  if (!fotos.some(([a]) => a === "frente")) return new NextResponse("La foto de frente es obligatoria", { status: 400 });

  const trabajoId = crearTrabajo(async (emitir) => {
    const prov = proveedores();
    for (const [i, [angulo, buf]] of fotos.entries()) {
      emitir({ etapa: "segmentando", progreso: i / fotos.length });
      if (!autoBorrar) await almacen.put(`u/${usuarioId}/originales/perfiles/${perfilId}/${angulo}.webp`, buf, "image/webp");
      const img = await decodificar(buf, 2048);
      const s = await prov.persona.segmentar(img);
      const enc = (x: typeof img) => sharp(x.data, { raw: { width: x.ancho, height: x.alto, channels: 4 } });
      await almacen.put(`u/${usuarioId}/perfiles/${perfilId}/${angulo}-recorte.webp`, await enc(s.recorte).webp({ quality: 92 }).toBuffer(), "image/webp");
      await almacen.put(`u/${usuarioId}/perfiles/${perfilId}/${angulo}-proteccion.png`, await enc(s.mascaraProteccion).png().toBuffer(), "image/png");
    }
    // TODO: estimar SMPL-X (forma) y medidas, tono de piel en Lab; insertar `perfiles_corporales`.
    emitir({ etapa: "listo", progreso: 1, resultado: { perfilId } });
  });
  return NextResponse.json({ perfilId, trabajoId }, { status: 202 });
}

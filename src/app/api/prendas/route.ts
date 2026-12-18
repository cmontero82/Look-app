import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { crearTrabajo } from "@/server/jobs";
import { almacen } from "@/server/storage";
import { proveedores } from "@/server/pipeline/providers";
import { procesarPrenda } from "@/server/pipeline/garment";

export const runtime = "nodejs";
const MAX_BYTES = 12 * 1024 * 1024;

/** Alta de prenda: devuelve un trabajo cuyo progreso se sigue por SSE en /api/trabajos/:id */
export async function POST(req: Request) {
  const form = await req.formData();
  const fuente = (form.get("fuente") as "foto" | "captura" | "url" | null) ?? "foto";
  let buf: Buffer;

  if (fuente === "url") {
    const url = String(form.get("url") ?? "");
    if (!/^https:\/\//.test(url)) return new NextResponse("URL no válida", { status: 400 });
    // En producción: extraer og:image / JSON-LD Product del HTML (con lista de dominios y límites).
    return new NextResponse("Importación por enlace pendiente de implementar (Fase 2)", { status: 501 });
  } else {
    const f = form.get("imagen");
    if (!(f instanceof Blob)) return new NextResponse("Falta imagen", { status: 400 });
    if (f.size > MAX_BYTES) return new NextResponse("Imagen demasiado grande", { status: 413 });
    buf = Buffer.from(await f.arrayBuffer());
  }

  const usuarioId = "demo"; // TODO: sesión real (Auth.js / Supabase Auth)
  const prendaId = nanoid(12);
  const trabajoId = crearTrabajo(async (emitir) => {
    emitir({ etapa: "subiendo", progreso: 0.05 });
    const r = await procesarPrenda(buf, fuente, proveedores(), (etapa, progreso) => emitir({ etapa, progreso }));
    const base = `u/${usuarioId}/prendas/${prendaId}`;
    await almacen.put(`${base}/recorte.webp`, r.recortePng, "image/webp");
    await almacen.put(`${base}/mascara.png`, r.mascaraPng, "image/png");
    // TODO: insertar fila en `prendas` (Drizzle) y, si autoBorrarOriginales=false, guardar el original.
    emitir({
      etapa: "listo",
      progreso: 1,
      resultado: {
        id: prendaId,
        categoria: r.categoria,
        colores: r.colores.map((c) => ({ hex: c.hex, nombre: c.nombre })),
        recorteUrl: await almacen.urlFirmada(`${base}/recorte.webp`),
      },
    });
  });

  return NextResponse.json({ trabajoId, prendaId }, { status: 202 });
}

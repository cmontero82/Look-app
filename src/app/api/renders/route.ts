import { NextResponse } from "next/server";
import { z } from "zod";
import { comboHash } from "@/lib/hash";
import { proveedores } from "@/server/pipeline/providers";
import { solicitarRender } from "@/server/pipeline/render";

export const runtime = "nodejs";

const Esquema = z.object({
  perfilId: z.string(),
  items: z.array(z.object({ prendaId: z.string(), visible: z.boolean(), estilo: z.string().optional() })),
  iluminacion: z.enum(["dia", "interior_calido", "noche"]),
  tipo: z.enum(["vton", "multivista", "avatar_3d"]),
  angulos: z.array(z.enum(["frente", "perfil_izq", "espalda", "perfil_der"])).default(["frente"]),
});

/** Pide (o recupera del caché) las vistas de un look. */
export async function POST(req: Request) {
  const p = Esquema.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: p.error.flatten() }, { status: 400 });
  const { perfilId, items, iluminacion, tipo, angulos } = p.data;
  const hash = await comboHash({ perfilId, items: items as never, iluminacion: "dia" }); // la luz se aplica en el visor
  const r = await solicitarRender(
    { usuarioId: "demo", perfilId, comboHash: hash, prendaIds: items.filter((i) => i.visible).map((i) => i.prendaId), iluminacion, tipo, angulos },
    proveedores(),
    { plan: "free", rendersHoy: 0, gastoMesEur: 0 },
  );
  return NextResponse.json({ comboHash: hash, ...r });
}

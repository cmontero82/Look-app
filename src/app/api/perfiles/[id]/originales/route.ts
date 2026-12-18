import { NextResponse } from "next/server";
import { almacen } from "@/server/storage";

export const runtime = "nodejs";

/** Borrado bajo demanda de las fotos originales del gemelo (el recorte sigue funcionando). */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const usuarioId = "demo"; // TODO: sesión + verificación de propiedad del perfil
  const borrados = await almacen.borrarPrefijo(`u/${usuarioId}/originales/perfiles/${id}/`);
  // TODO: poner originalKey = null en perfiles_corporales.fotos y registrar en log de auditoría.
  return NextResponse.json({ borrados });
}

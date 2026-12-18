import { suscribir } from "@/server/jobs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Server-Sent Events con las etapas del pipeline (estados de carga por etapas). */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const enc = new TextEncoder();
  let cancelar: (() => void) | null = null;
  const stream = new ReadableStream({
    start(ctrl) {
      cancelar = suscribir(id, (e) => {
        ctrl.enqueue(enc.encode(`data: ${JSON.stringify(e)}\n\n`));
        if (e.etapa === "listo" || e.error) { cancelar?.(); ctrl.close(); }
      });
      if (!cancelar) {
        ctrl.enqueue(enc.encode(`data: ${JSON.stringify({ etapa: "subiendo", error: "Trabajo no encontrado" })}\n\n`));
        ctrl.close();
      }
    },
    cancel() { cancelar?.(); },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store", Connection: "keep-alive" } });
}

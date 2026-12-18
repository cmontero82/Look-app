"use client";
/**
 * Tu foto (gemelo digital, Fase 1): una foto de cuerpo entero de frente.
 * Se recorta en el dispositivo y se estiman hombros, caderas y tobillos
 * a partir de la silueta para colocar las prendas encima.
 */
import { useState } from "react";
import { aCanvas, canvasABlob, quitarFondo, recortarAContenido } from "@/lib/local/recorte";
import { leer } from "@/lib/local/db";
import { estimarKeypoints } from "@/lib/local/analisis";
import { useArmario, type SujetoGuardado } from "@/store/armario";
import { Boton, Sheet } from "@/components/ui/primitives";
import { MaskEditor } from "@/components/ui/MaskEditor";

export function SubjectSheet({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const sujeto = useArmario((s) => s.sujeto);
  const guardarSujeto = useArmario((s) => s.guardarSujeto);
  const borrarSujeto = useArmario((s) => s.borrarSujeto);
  const [estado, setEstado] = useState<{ texto: string; fraccion: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [edicion, setEdicion] = useState<{ original: HTMLCanvasElement; recorte: HTMLCanvasElement } | null>(null);

  async function procesar(f: File) {
    setError(null); setAviso(null);
    try {
      const { canvas, original, metodo } = await quitarFondo(f, (texto, fraccion) => setEstado({ texto, fraccion }));
      if (metodo === "color") setAviso("Recorte básico (sin IA en este dispositivo). Retócalo con Borrar y Recuperar.");
      setEdicion({ original, recorte: canvas });
      setEstado(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo procesar la foto");
      setEstado(null);
    }
  }

  async function editarGuardado() {
    setError(null); setAviso(null);
    try {
      const s = await leer<SujetoGuardado>("sujeto");
      if (!s) return;
      if (s.original && s.recorteCompleto) {
        const recorte = await aCanvas(s.recorteCompleto, undefined, undefined, 4096);
        const original = await aCanvas(s.original, recorte.width, recorte.height);
        setEdicion({ original, recorte });
      } else {
        // Fotos guardadas antes de esta versión: solo se puede borrar, no recuperar.
        const recorte = await aCanvas(s.imagen, undefined, undefined, 4096);
        const original = await aCanvas(s.imagen, recorte.width, recorte.height);
        setAviso("Esta foto se guardó antes de poder re-editarla: puedes quitar cosas, pero Recuperar no devuelve lo ya borrado. Para eso, vuelve a subirla con «Cambiar foto».");
        setEdicion({ original, recorte });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo abrir el recorte");
    }
  }

  async function confirmar(c: HTMLCanvasElement) {
    try {
      const limpio = recortarAContenido(c, 0.03);
      if (!limpio) throw new Error("No ha quedado nada de la foto. Pulsa Deshacer o Recuperar.");
      const ctx = limpio.getContext("2d")!;
      const rgba = { data: ctx.getImageData(0, 0, limpio.width, limpio.height).data, ancho: limpio.width, alto: limpio.height };
      const aspecto = limpio.width / limpio.height;
      if (aspecto > 0.75) setAviso("La foto no parece de cuerpo entero. Para que la ropa encaje, sal de la cabeza a los pies.");
      await guardarSujeto({
        imagen: await canvasABlob(limpio, "image/webp", 0.94),
        aspecto,
        keypoints: estimarKeypoints(rgba),
        original: edicion ? await canvasABlob(edicion.original, "image/jpeg", 0.92) : undefined,
        recorteCompleto: await canvasABlob(c, "image/png"),
      });
      setEdicion(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo guardar la foto");
    }
  }

  return (
    <Sheet abierto={abierto} onCerrar={onCerrar} titulo="Tu foto">
      <p className="mb-4 text-[13px] text-tenue">
        De pie, de frente, de la cabeza a los pies, brazos ligeramente separados y ropa ajustada. Una pared lisa detrás ayuda.
      </p>
      {edicion ? (
        <MaskEditor original={edicion.original} recorte={edicion.recorte} onListo={confirmar} onCancelar={() => setEdicion(null)} />
      ) : (
      <div className="grid min-h-64 place-items-center overflow-hidden rounded-2xl border border-dashed border-black/15 bg-fondo">
        {sujeto && !estado ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={sujeto.src} alt="Tu recorte" className="max-h-80 object-contain" />
        ) : estado ? (
          <div className="w-full px-6">
            <div className="mb-1.5 text-[13px]">{estado.texto}…</div>
            <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]"><div className="h-full rounded-full bg-acento transition-all" style={{ width: `${Math.round(estado.fraccion * 100)}%` }} /></div>
          </div>
        ) : (
          <label className="cursor-pointer p-6 text-center text-[13px] text-tenue">
            <span className="block text-[15px] font-medium text-tinta">Haz o elige tu foto</span>
            Solo se guarda en este dispositivo
            <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && procesar(e.target.files[0])} />
          </label>
        )}
      </div>
      )}
      {aviso && <p className="mt-3 text-[12px] text-aviso">{aviso}</p>}
      {error && <p className="mt-3 text-[13px] text-red-500">{error}</p>}
      {!edicion && <div className="mt-5 flex flex-wrap justify-end gap-2">
        {sujeto && !estado && (
          <>
            <Boton onClick={() => borrarSujeto()}>Borrar mi foto</Boton>
            <Boton onClick={editarGuardado}>Editar recorte</Boton>
            <label className="inline-flex h-9 cursor-pointer items-center rounded-[var(--radius-control)] bg-black/[0.05] px-3.5 text-[13px] font-medium">
              Cambiar foto
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && procesar(e.target.files[0])} />
            </label>
          </>
        )}
        <Boton variante="primario" onClick={onCerrar} disabled={!!estado}>Listo</Boton>
      </div>}
    </Sheet>
  );
}

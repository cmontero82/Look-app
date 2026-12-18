"use client";
/**
 * Alta de prenda en 3 entradas: foto propia, captura de tienda o URL de producto.
 * Flujo: elegir → (captura: proponer recorte en cliente) → comprimir → subir →
 * seguir las etapas del pipeline → confirmar categoría/capa/color.
 */
import { useEffect, useRef, useState } from "react";
import { CAPA_POR_CATEGORIA, ETIQUETA_ETAPA, type Categoria, type EtapaPipeline } from "@/types/domain";
import { comprimirImagen, recortarRegion } from "@/lib/image/compress";
import { proponerCajaProducto, type Caja } from "@/lib/image/screenshotCrop";
import { Boton, Etapas, Segmentado, Sheet } from "@/components/ui/primitives";

type Fuente = "foto" | "captura" | "url";
const ETAPAS: EtapaPipeline[] = ["subiendo", "segmentando", "normalizando", "clasificando", "listo"];

interface ResultadoPipeline {
  id: string;
  categoria: Categoria;
  colores: Array<{ hex: string; nombre: string }>;
  recorteUrl: string;
}

export function AddGarmentSheet({ abierto, onCerrar, onCreada }: { abierto: boolean; onCerrar: () => void; onCreada?: (r: ResultadoPipeline) => void }) {
  const [fuente, setFuente] = useState<Fuente>("foto");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caja, setCaja] = useState<Caja | null>(null);
  const [url, setUrl] = useState("");
  const [etapa, setEtapa] = useState(-1);
  const [resultado, setResultado] = useState<ResultadoPipeline | null>(null);
  const [error, setError] = useState<string | null>(null);
  const zonaPegar = useRef<HTMLDivElement>(null);

  // Pegar captura desde el portapapeles (⌘V / Ctrl+V) — el gesto más rápido en escritorio.
  useEffect(() => {
    if (!abierto) return;
    const alPegar = (e: ClipboardEvent) => {
      const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/"));
      if (f) { setFuente("captura"); void elegir(f); }
    };
    window.addEventListener("paste", alPegar);
    return () => window.removeEventListener("paste", alPegar);
  }, [abierto]);

  async function elegir(f: File) {
    setArchivo(f);
    setResultado(null);
    setError(null);
    const u = URL.createObjectURL(f);
    setPreview(u);
    // Propuesta de recorte instantánea para capturas de tienda.
    const bmp = await createImageBitmap(f);
    const esc = Math.min(1, 480 / Math.max(bmp.width, bmp.height));
    const c = new OffscreenCanvas(Math.round(bmp.width * esc), Math.round(bmp.height * esc));
    const ctx = c.getContext("2d")!;
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    setCaja(proponerCajaProducto(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height));
    bmp.close();
  }

  async function procesar() {
    setError(null);
    try {
      setEtapa(0);
      const form = new FormData();
      form.set("fuente", fuente);
      if (fuente === "url") {
        form.set("url", url);
      } else if (archivo) {
        const recorte = fuente === "captura" && caja ? await recortarRegion(archivo, caja) : archivo;
        const { blob } = await comprimirImagen(recorte, { ladoLargo: 1536 });
        form.set("imagen", blob, "prenda.webp");
      }
      const r = await fetch("/api/prendas", { method: "POST", body: form });
      if (!r.ok) throw new Error(await r.text());
      const { trabajoId } = (await r.json()) as { trabajoId: string };

      // Seguimiento por etapas vía Server-Sent Events.
      await new Promise<void>((ok, ko) => {
        const es = new EventSource(`/api/trabajos/${trabajoId}`);
        es.onmessage = (ev) => {
          const d = JSON.parse(ev.data) as { etapa: EtapaPipeline; resultado?: ResultadoPipeline; error?: string };
          if (d.error) { es.close(); ko(new Error(d.error)); return; }
          setEtapa(ETAPAS.indexOf(d.etapa));
          if (d.etapa === "listo" && d.resultado) { setResultado(d.resultado); es.close(); ok(); }
        };
        es.onerror = () => { es.close(); ko(new Error("Conexión perdida")); };
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error inesperado");
      setEtapa(-1);
    }
  }

  return (
    <Sheet abierto={abierto} onCerrar={onCerrar} titulo="Añadir prenda">
      <Segmentado<Fuente>
        className="mb-4"
        valor={fuente}
        onCambio={setFuente}
        opciones={[{ valor: "foto", etiqueta: "Foto propia" }, { valor: "captura", etiqueta: "Captura de tienda" }, { valor: "url", etiqueta: "Enlace" }]}
      />

      {fuente === "url" ? (
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://tienda.com/producto/…"
          className="h-11 w-full rounded-xl border border-linea px-3 text-[14px] outline-none focus:border-acento"
        />
      ) : (
        <div ref={zonaPegar} className="relative grid min-h-48 place-items-center overflow-hidden rounded-2xl border border-dashed border-black/15 bg-fondo">
          {preview ? (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="" className="max-h-72 rounded-xl" />
              {fuente === "captura" && caja && (
                <div
                  className="absolute rounded-lg border-2 border-acento bg-acento/10"
                  style={{ left: `${caja.x * 100}%`, top: `${caja.y * 100}%`, width: `${caja.w * 100}%`, height: `${caja.h * 100}%` }}
                  title="Recorte propuesto (se refina en el servidor)"
                />
              )}
            </div>
          ) : (
            <label className="cursor-pointer p-6 text-center text-[13px] text-tenue">
              <span className="block text-[15px] font-medium text-tinta">{fuente === "captura" ? "Pega o suelta una captura" : "Haz o elige una foto"}</span>
              Fondo liso y prenda extendida dan el mejor recorte
              <input type="file" accept="image/*" capture={fuente === "foto" ? "environment" : undefined} className="hidden" onChange={(e) => e.target.files?.[0] && elegir(e.target.files[0])} />
            </label>
          )}
        </div>
      )}

      {etapa >= 0 && !resultado && (
        <div className="mt-4"><Etapas etapas={ETAPAS.map((e) => ETIQUETA_ETAPA[e])} actual={etapa} /></div>
      )}

      {resultado && (
        <div className="mt-4 flex items-center gap-4 rounded-2xl bg-fondo p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={resultado.recorteUrl} alt="" className="h-20 w-20 rounded-xl bg-white object-contain" />
          <div className="text-[13px]">
            <div className="font-medium capitalize">{resultado.categoria.replace("_", " ")}</div>
            <div className="text-tenue">Capa: {CAPA_POR_CATEGORIA[resultado.categoria]}</div>
            <div className="mt-1 flex gap-1">
              {resultado.colores.map((c) => <span key={c.hex} title={c.nombre} className="h-4 w-4 rounded-full border border-black/10" style={{ background: c.hex }} />)}
            </div>
          </div>
        </div>
      )}

      {error && <p className="mt-3 text-[13px] text-red-500">{error}</p>}

      <div className="mt-5 flex justify-end gap-2">
        <Boton onClick={onCerrar}>Cancelar</Boton>
        {resultado ? (
          <Boton variante="primario" onClick={() => { onCreada?.(resultado); onCerrar(); }}>Guardar en armario</Boton>
        ) : (
          <Boton variante="primario" disabled={(fuente === "url" ? !url : !archivo) || etapa >= 0} onClick={procesar}>Procesar</Boton>
        )}
      </div>
    </Sheet>
  );
}

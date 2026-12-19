"use client";
/**
 * «Probar con IA»: viste tu foto con una prenda del look usando una demo
 * gratuita de Hugging Face (o tu Colab). Si una va lenta o no carga, eliges otra.
 */
import { useEffect, useMemo, useState } from "react";
import type { Capa } from "@/types/domain";
import { useComparador, type LadoLook } from "@/store/comparator";
import { prendaPorId, useArmario } from "@/store/armario";
import { SERVIDORES, probarConIA, type IdServidor, type Progreso } from "@/lib/ia/probador";
import { quitarFondo } from "@/lib/local/recorte";
import { guardarRecorteComoSujeto } from "@/lib/local/sujeto";
import { Boton, Chip, Sheet } from "@/components/ui/primitives";

const PREFERENCIA: Capa[] = ["exterior", "intermedia", "base", "inferior"];
const CLAVE = "looks-ia";
const COLAB = "https://colab.research.google.com/github/cmontero82/Look-app/blob/main/colab/LOOKs_probador.ipynb";

interface Ajustes { servidor: IdServidor; urlPropia: string; tokenHF: string }
const leerAjustes = (): Ajustes => {
  try { return { servidor: "idm", urlPropia: "", tokenHF: "", ...JSON.parse(localStorage.getItem(CLAVE) ?? "{}") }; }
  catch { return { servidor: "idm", urlPropia: "", tokenHF: "" }; }
};

export function TryOnSheet({ lado, abierto, onCerrar }: { lado: LadoLook; abierto: boolean; onCerrar: () => void }) {
  const items = useComparador((s) => s.looks[lado].items);
  const sujeto = useArmario((s) => s.sujeto);
  const tieneOriginal = useArmario((s) => s.tieneOriginal);
  useArmario((s) => s.propias);
  const prendas = useMemo(
    () => items.map((i) => prendaPorId(i.prendaId)).filter((p): p is NonNullable<typeof p> => !!p && PREFERENCIA.includes(p.capa)),
    [items],
  );
  const [ajustes, setAjustes] = useState<Ajustes>({ servidor: "idm", urlPropia: "", tokenHF: "" });
  const [prendaId, setPrendaId] = useState<string | null>(null);
  const [progreso, setProgreso] = useState<Progreso | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resultado, setResultado] = useState<{ url: string; blob: Blob; demo: string } | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [verMas, setVerMas] = useState(false);

  useEffect(() => { setAjustes(leerAjustes()); }, []);
  useEffect(() => { localStorage.setItem(CLAVE, JSON.stringify(ajustes)); }, [ajustes]);
  useEffect(() => {
    if (!abierto) return;
    const orden = [...prendas].sort((a, b) => PREFERENCIA.indexOf(a.capa) - PREFERENCIA.indexOf(b.capa));
    setPrendaId((id) => (id && prendas.some((p) => p.id === id) ? id : orden[0]?.id ?? null));
  }, [abierto, prendas]);
  useEffect(() => () => { if (resultado) URL.revokeObjectURL(resultado.url); }, [resultado]);

  const prenda = prendas.find((p) => p.id === prendaId);
  const servidor = SERVIDORES.find((s) => s.id === ajustes.servidor) ?? SERVIDORES[0]!;
  const noSabe = prenda && !servidor.capas.includes(prenda.capa);

  async function generar() {
    if (!sujeto || !prenda) return;
    setError(null); setAviso(null); setResultado(null);
    try {
      const { imagen, espacio } = await probarConIA({
        servidor, urlPropia: ajustes.urlPropia, tokenHF: ajustes.tokenHF,
        personaSrc: sujeto.src, prendaSrc: prenda.forma.src, prendaNombre: prenda.nombre, capa: prenda.capa,
        progreso: setProgreso,
      });
      setResultado({ url: URL.createObjectURL(imagen), blob: imagen, demo: espacio });
    } catch (e) {
      const m = e instanceof Error ? e.message : "No ha funcionado. Prueba otra demo.";
      if (m.startsWith("CUPO:")) setVerMas(true);
      setError(m.replace(/^CUPO:\s*/, ""));
    } finally {
      setProgreso(null);
    }
  }

  async function usarComoFoto() {
    if (!resultado) return;
    setError(null);
    try {
      setProgreso({ texto: "Recortando el resultado" });
      const archivo = new File([resultado.blob], "probador.jpg", { type: "image/jpeg" });
      const { canvas, original } = await quitarFondo(archivo, (texto, fraccion) => setProgreso({ texto, fraccion }));
      await useArmario.getState().respaldarOriginal();
      await guardarRecorteComoSujeto(canvas, original);
      if (prenda) useComparador.getState().alternarVisible(lado, prenda.id);
      setAviso("Ya es tu foto. He ocultado esa prenda en el look para que no se superponga; ahora puedes probarte otra encima. Cuando quieras, «Volver a mi foto original».");
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo guardar como tu foto");
    } finally {
      setProgreso(null);
    }
  }

  const ocupado = !!progreso;

  return (
    <Sheet abierto={abierto} onCerrar={onCerrar} titulo="Probar con IA">
      {!sujeto ? (
        <p className="text-[13px] text-tenue">Primero sube tu foto con «＋ Mi foto».</p>
      ) : prendas.length === 0 ? (
        <p className="text-[13px] text-tenue">Añade a este look la prenda que quieres probarte (camisa, jersey, chaqueta o pantalón).</p>
      ) : (
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[12px] font-medium text-tenue">Prenda</div>
            <div className="flex flex-wrap gap-1.5">
              {prendas.map((p) => <Chip key={p.id} activo={p.id === prendaId} onClick={() => setPrendaId(p.id)}>{p.nombre}</Chip>)}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[12px] font-medium text-tenue">Demo gratuita (si una va lenta o no carga, cambia a otra)</div>
            <div className="flex flex-wrap gap-1.5">
              {SERVIDORES.map((s) => (
                <Chip key={s.id} activo={s.id === servidor.id} onClick={() => setAjustes({ ...ajustes, servidor: s.id })}>{s.nombre}</Chip>
              ))}
            </div>
            <p className="mt-1.5 text-[12px] text-tenue">{servidor.descripcion}</p>
            {servidor.id === "propio" && (
              <div className="mt-2 space-y-1.5">
                <input
                  value={ajustes.urlPropia}
                  onChange={(e) => setAjustes({ ...ajustes, urlPropia: e.target.value })}
                  placeholder="https://xxxxxxxx.gradio.live"
                  inputMode="url"
                  className="h-9 w-full rounded-[10px] bg-black/[0.05] px-3 text-[13px] outline-none"
                />
                <a href={COLAB} target="_blank" rel="noreferrer" className="text-[12px] text-acento">Abrir el cuaderno de Colab ›</a>
              </div>
            )}
            {noSabe && <p className="mt-1.5 text-[12px] text-aviso">{servidor.nombre} solo viste la parte de arriba. Para pantalones elige Leffa u OOTDiffusion.</p>}
          </div>

          <div className="rounded-2xl bg-black/[0.03] p-3">
            {ajustes.tokenHF.trim().startsWith("hf_") && !verMas ? (
              <button className="text-[12px] text-tenue" onClick={() => setVerMas(true)}>✓ Cuenta de Hugging Face conectada · cambiar</button>
            ) : (
              <div className="space-y-1.5 text-[12px] text-tenue">
                <p className="font-medium text-tinta">Necesitas una cuenta gratuita de Hugging Face (una sola vez)</p>
                <p>Sin cuenta, sus GPU gratis no te dejan generar. Es gratis y no pide tarjeta.</p>
                <ol className="list-decimal space-y-0.5 pl-4">
                  <li><a className="text-acento" href="https://huggingface.co/join" target="_blank" rel="noreferrer">Crea la cuenta</a> y confirma el correo.</li>
                  <li><a className="text-acento" href="https://huggingface.co/settings/tokens/new?tokenType=read" target="_blank" rel="noreferrer">Crea un token de tipo «Read»</a>, ponle cualquier nombre y cópialo (empieza por hf_).</li>
                  <li>Pégalo aquí. Se guarda solo en este móvil.</li>
                </ol>
                <input
                  value={ajustes.tokenHF}
                  onChange={(e) => setAjustes({ ...ajustes, tokenHF: e.target.value.trim() })}
                  placeholder="hf_…"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="h-9 w-full rounded-[10px] bg-white px-3 font-mono text-[12px] text-tinta outline-none ring-1 ring-black/10"
                />
                {verMas && <button className="text-acento" onClick={() => setVerMas(false)}>Listo</button>}
              </div>
            )}
          </div>

          <p className="text-[11px] text-tenue">Al pulsar «Generar», tu foto y la de la prenda se envían a la demo elegida para crear la imagen. El resto se queda en tu móvil.</p>

          {progreso && (
            <div>
              <div className="mb-1.5 text-[13px]">{progreso.texto}…</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                <div className={`h-full rounded-full bg-acento transition-all ${progreso.fraccion == null ? "w-1/3 animate-pulse" : ""}`} style={progreso.fraccion != null ? { width: `${Math.round(progreso.fraccion * 100)}%` } : undefined} />
              </div>
            </div>
          )}
          {error && <p className="text-[13px] text-red-500">{error}</p>}

          {resultado && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <figure className="overflow-hidden rounded-2xl bg-fondo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sujeto.src} alt="Antes" className="aspect-[3/4] w-full object-contain" />
                  <figcaption className="py-1 text-center text-[11px] text-tenue">Antes</figcaption>
                </figure>
                <figure className="overflow-hidden rounded-2xl bg-fondo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resultado.url} alt="Con la prenda" className="aspect-[3/4] w-full object-contain" />
                  <figcaption className="py-1 text-center text-[11px] text-tenue">Con IA · {resultado.demo}</figcaption>
                </figure>
              </div>
              {aviso && <p className="text-[12px] text-aviso">{aviso}</p>}
              <div className="flex flex-wrap justify-end gap-2">
                <a href={resultado.url} download="looks-probador.jpg" className="inline-flex h-9 items-center rounded-[var(--radius-control)] bg-black/[0.05] px-3.5 text-[13px] font-medium">Descargar</a>
                <Boton onClick={usarComoFoto} disabled={ocupado}>Usar como base</Boton>
              </div>
            </div>
          )}

          {tieneOriginal && (
            <button className="text-[12px] text-acento" disabled={ocupado} onClick={() => { void useArmario.getState().volverAOriginal(); setAviso(null); }}>
              ↺ Volver a mi foto original
            </button>
          )}
          <div className="flex justify-end gap-2">
            <Boton onClick={onCerrar}>Cerrar</Boton>
            <Boton variante="primario" onClick={generar} disabled={ocupado || !prenda || !!noSabe}>
              {resultado ? "Generar otra vez" : "Generar"}
            </Boton>
          </div>
        </div>
      )}
    </Sheet>
  );
}

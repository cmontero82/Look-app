"use client";
/**
 * Alta de prenda real: foto propia o captura de tienda.
 * Todo ocurre en el dispositivo: recorte de fondo con IA local, recorte al
 * contenido, colores, anclajes y guardado en IndexedDB.
 */
import { useEffect, useState } from "react";
import { CAPA_POR_CATEGORIA, type Capa, type Categoria, type ColorEtiqueta, type AnclajesPrenda } from "@/types/domain";
import { recortarRegion } from "@/lib/image/compress";
import { proponerCajaProducto, type Caja } from "@/lib/image/screenshotCrop";
import { canvasABlob, encuadrar, limpiarMotas, quitarFondo, recortarAContenido } from "@/lib/local/recorte";
import { estimarAnclajesPrenda, sugerirCapa } from "@/lib/local/analisis";
import { coloresDominantes } from "@/lib/color";
import { useArmario } from "@/store/armario";
import { useComparador } from "@/store/comparator";
import { Boton, Chip, Segmentado, Sheet } from "@/components/ui/primitives";
import { MaskEditor } from "@/components/ui/MaskEditor";

type Fuente = "foto" | "captura";

const GRUPOS: Array<{ capa: Capa; etiqueta: string; categorias: Array<[Categoria, string]> }> = [
  { capa: "base", etiqueta: "Parte de arriba", categorias: [["camiseta", "Camiseta"], ["camisa", "Camisa"], ["polo", "Polo"]] },
  { capa: "intermedia", etiqueta: "Capa intermedia", categorias: [["jersey", "Jersey"], ["sudadera", "Sudadera"]] },
  { capa: "exterior", etiqueta: "Exterior", categorias: [["americana", "Americana"], ["chaqueta", "Chaqueta"], ["abrigo", "Abrigo"]] },
  { capa: "inferior", etiqueta: "Parte de abajo", categorias: [["chino", "Chino"], ["vaquero", "Vaquero"], ["pantalon_vestir", "Pantalón de vestir"], ["short", "Bermuda"]] },
  { capa: "calzado", etiqueta: "Calzado", categorias: [["zapatilla", "Zapatillas"], ["zapato_vestir", "Zapatos"], ["mocasin", "Mocasines"], ["bota", "Botas"]] },
];
const PRIMERA: Record<Capa, Categoria> = { base: "camiseta", intermedia: "jersey", exterior: "chaqueta", inferior: "chino", calzado: "zapatilla", accesorio: "accesorio" };
const NOMBRE: Partial<Record<Categoria, string>> = Object.fromEntries(GRUPOS.flatMap((g) => g.categorias));

interface Procesada {
  blob: Blob;
  url: string;
  aspecto: number;
  colores: ColorEtiqueta[];
  rgba: { data: Uint8ClampedArray; ancho: number; alto: number };
  metodo: "ia" | "color";
}

export function AddGarmentSheet({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const [fuente, setFuente] = useState<Fuente>("foto");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caja, setCaja] = useState<Caja | null>(null);
  const [estado, setEstado] = useState<{ texto: string; fraccion: number } | null>(null);
  const [res, setRes] = useState<Procesada | null>(null);
  const [categoria, setCategoria] = useState<Categoria>("camiseta");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [edicion, setEdicion] = useState<{ original: HTMLCanvasElement; recorte: HTMLCanvasElement; metodo: "ia" | "color" } | null>(null);
  const agregar = useArmario((s) => s.agregarPrenda);

  function reiniciar() {
    if (preview) URL.revokeObjectURL(preview);
    if (res) URL.revokeObjectURL(res.url);
    setArchivo(null); setPreview(null); setCaja(null); setEstado(null); setRes(null); setNombre(""); setError(null); setEdicion(null);
  }

  // Pegar captura desde el portapapeles (escritorio).
  useEffect(() => {
    if (!abierto) return;
    const alPegar = (e: ClipboardEvent) => {
      const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/"));
      if (f) { setFuente("captura"); void elegir(f, "captura"); }
    };
    window.addEventListener("paste", alPegar);
    return () => window.removeEventListener("paste", alPegar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto]);

  async function elegir(f: File, modo: Fuente = fuente) {
    reiniciar();
    setArchivo(f);
    setPreview(URL.createObjectURL(f));
    if (modo === "captura") {
      const bmp = await createImageBitmap(f);
      const esc = Math.min(1, 480 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * esc); c.height = Math.round(bmp.height * esc);
      const ctx = c.getContext("2d")!;
      ctx.drawImage(bmp, 0, 0, c.width, c.height);
      setCaja(proponerCajaProducto(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height));
      bmp.close();
    }
  }

  async function procesar() {
    if (!archivo) return;
    setError(null);
    try {
      const entrada = fuente === "captura" && caja ? await recortarRegion(archivo, caja, "image/png") : archivo;
      const { canvas, original, metodo } = await quitarFondo(entrada, (texto, fraccion) => setEstado({ texto, fraccion }));
      limpiarMotas(canvas);
      const enc = encuadrar(canvas, original);
      setEdicion({ original: enc.original, recorte: enc.recorte, metodo });
      setEstado(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo procesar la imagen");
      setEstado(null);
    }
  }

  async function confirmarRecorte(canvas: HTMLCanvasElement) {
    if (!edicion) return;
    const metodo = edicion.metodo;
    setError(null);
    try {
      const limpio = recortarAContenido(canvas, 0.02);
      if (!limpio) throw new Error("No he encontrado la prenda en la foto. Prueba con la prenda extendida sobre un fondo liso.");
      const ctx = limpio.getContext("2d")!;
      const datos = ctx.getImageData(0, 0, limpio.width, limpio.height).data;
      const rgba = { data: datos, ancho: limpio.width, alto: limpio.height };
      const colores = coloresDominantes(datos, 3);
      const blob = await canvasABlob(limpio);
      const cat = PRIMERA[sugerirCapa(rgba)];
      setCategoria(cat);
      setRes({ blob, url: URL.createObjectURL(blob), aspecto: limpio.width / limpio.height, colores, rgba, metodo });
      setEdicion(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo procesar la imagen");
    }
  }

  async function guardarPrenda() {
    if (!res) return;
    const capa = CAPA_POR_CATEGORIA[categoria];
    const anclajes: AnclajesPrenda = estimarAnclajesPrenda(res.rgba, capa);
    const color = res.colores[0]?.nombre;
    const id = await agregar({
      nombre: nombre.trim() || `${NOMBRE[categoria] ?? "Prenda"}${color ? ` ${color}` : ""}`,
      categoria,
      colores: res.colores,
      anclajes,
      aspecto: res.aspecto,
      origen: fuente === "captura" ? "captura" : "propia",
      imagen: res.blob,
    });
    // La prenda nueva entra directamente en el look activo del comparador.
    const comp = useComparador.getState();
    comp.ponerPrenda(comp.activo, id);
    reiniciar();
    onCerrar();
  }

  return (
    <Sheet abierto={abierto} onCerrar={() => { reiniciar(); onCerrar(); }} titulo="Añadir prenda">
      {edicion && !res && (
        <>
          {edicion.metodo === "color" && <p className="mb-3 text-[12px] text-aviso">Recorte básico (sin IA en este dispositivo). Retócalo con Borrar y Recuperar.</p>}
          <MaskEditor original={edicion.original} recorte={edicion.recorte} onListo={confirmarRecorte} onCancelar={reiniciar} />
        </>
      )}
      {!res && !edicion && (
        <>
          <Segmentado<Fuente>
            className="mb-4"
            valor={fuente}
            onCambio={(f) => { setFuente(f); reiniciar(); }}
            opciones={[{ valor: "foto", etiqueta: "Foto de mi prenda" }, { valor: "captura", etiqueta: "Captura de tienda" }]}
          />
          <div className="relative grid min-h-48 place-items-center overflow-hidden rounded-2xl border border-dashed border-black/15 bg-fondo">
            {preview ? (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="" className="max-h-72 rounded-xl" />
                {fuente === "captura" && caja && (
                  <div className="absolute rounded-lg border-2 border-acento bg-acento/10" style={{ left: `${caja.x * 100}%`, top: `${caja.y * 100}%`, width: `${caja.w * 100}%`, height: `${caja.h * 100}%` }} />
                )}
              </div>
            ) : (
              <label className="cursor-pointer p-6 text-center text-[13px] text-tenue">
                <span className="block text-[15px] font-medium text-tinta">{fuente === "captura" ? "Elige una captura de pantalla" : "Haz o elige una foto"}</span>
                {fuente === "captura" ? "Ficha de producto con la prenda bien visible" : "Prenda extendida o colgada, de frente, con buena luz"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && elegir(e.target.files[0])} />
              </label>
            )}
          </div>
          {estado && (
            <div className="mt-4">
              <div className="mb-1.5 text-[13px]">{estado.texto}…</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]"><div className="h-full rounded-full bg-acento transition-all" style={{ width: `${Math.round(estado.fraccion * 100)}%` }} /></div>
            </div>
          )}
        </>
      )}

      {res && (
        <div className="space-y-4">
          <div className="grid place-items-center rounded-2xl bg-[repeating-conic-gradient(#f2f2f4_0_25%,#fff_0_50%)] bg-[length:20px_20px] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={res.url} alt="" className="max-h-56 object-contain" />
          </div>
          
          <div>
            <div className="mb-2 text-[13px] font-medium">¿Qué es?</div>
            <div className="space-y-2">
              {GRUPOS.map((g) => (
                <div key={g.capa} className="flex flex-wrap items-center gap-1.5">
                  <span className="w-28 text-[11px] text-tenue">{g.etiqueta}</span>
                  {g.categorias.map(([c, e]) => <Chip key={c} activo={categoria === c} onClick={() => setCategoria(c)}>{e}</Chip>)}
                </div>
              ))}
            </div>
          </div>
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={`Nombre (opcional): ${NOMBRE[categoria] ?? ""} ${res.colores[0]?.nombre ?? ""}`} className="h-11 w-full rounded-xl border border-linea px-3 text-[14px] outline-none focus:border-acento" />
          <div className="flex items-center gap-1.5 text-[12px] text-tenue">
            Colores: {res.colores.map((c) => <span key={c.hex} title={c.nombre} className="h-4 w-4 rounded-full border border-black/10" style={{ background: c.hex }} />)}
          </div>
        </div>
      )}

      {error && <p className="mt-3 text-[13px] text-red-500">{error}</p>}
      <p className="mt-4 text-[11px] text-tenue">Se procesa y se guarda solo en este dispositivo.</p>

      {!edicion && <div className="mt-4 flex justify-end gap-2">
        <Boton onClick={() => { reiniciar(); onCerrar(); }}>Cancelar</Boton>
        {res ? (
          <Boton variante="primario" onClick={guardarPrenda}>Guardar en mi armario</Boton>
        ) : (
          <Boton variante="primario" disabled={!archivo || !!estado} onClick={procesar}>Quitar fondo</Boton>
        )}
      </div>}
    </Sheet>
  );
}

"use client";
/**
 * Armario y gemelo del usuario, guardados en el dispositivo (IndexedDB).
 * Las prendas de ejemplo solo se muestran hasta que subes las tuyas.
 */
import { create } from "zustand";
import { nanoid } from "nanoid";
import { CAPA_POR_CATEGORIA, FORMALIDAD_BASE, type AnclajesPrenda, type Categoria, type ColorEtiqueta } from "@/types/domain";
import { ARMARIO_DEMO, KEYPOINTS_MANIQUI, SUJETO_ASPECTO, maniqui, type PrendaDemo } from "@/lib/demo";
import type { KeypointsSujeto } from "@/lib/layers";
import { borrar, guardar, leer, leerTodo } from "@/lib/local/db";

export type PrendaVisual = PrendaDemo & { ajusteBase?: { escala: number; dx: number; dy: number } };

export interface SujetoLocal {
  src: string; // object URL del recorte
  aspecto: number;
  keypoints: KeypointsSujeto;
}

interface PrendaGuardada {
  id: string;
  nombre: string;
  categoria: Categoria;
  colores: ColorEtiqueta[];
  anclajes: AnclajesPrenda;
  aspecto: number;
  ajusteBase?: { escala: number; dx: number; dy: number };
  origen: "propia" | "captura";
  creadoEn: string;
  imagen: Blob;
}

export interface SujetoGuardado {
  imagen: Blob;
  aspecto: number;
  keypoints: KeypointsSujeto;
  /** Foto original y recorte sin encuadrar, para poder volver a editar el recorte. */
  original?: Blob;
  recorteCompleto?: Blob;
}

interface EstadoArmario {
  cargado: boolean;
  propias: PrendaVisual[];
  sujeto: SujetoLocal | null;
  mostrarEjemplos: boolean;
  cargar: () => Promise<void>;
  agregarPrenda: (p: Omit<PrendaGuardada, "id" | "creadoEn">) => Promise<string>;
  borrarPrenda: (id: string) => Promise<void>;
  ajustarPrenda: (id: string, ajuste: { escala: number; dx: number; dy: number }) => void;
  renombrarPrenda: (id: string, nombre: string) => void;
  guardarSujeto: (s: SujetoGuardado) => Promise<void>;
  borrarSujeto: () => Promise<void>;
  /** Hay una foto original guardada aparte (porque se usó un resultado de IA como base). */
  tieneOriginal: boolean;
  /** Guarda la foto actual como «original» antes de sustituirla por un resultado de IA (solo la primera vez). */
  respaldarOriginal: () => Promise<void>;
  volverAOriginal: () => Promise<void>;
  setMostrarEjemplos: (v: boolean) => void;
}

function aVisual(g: PrendaGuardada): PrendaVisual {
  const src = URL.createObjectURL(g.imagen);
  return {
    id: g.id,
    usuarioId: "local",
    nombre: g.nombre,
    categoria: g.categoria,
    capa: CAPA_POR_CATEGORIA[g.categoria],
    origen: g.origen,
    colores: g.colores,
    patron: "liso",
    formalidad: FORMALIDAD_BASE[g.categoria],
    originalKey: null,
    recorteKey: src,
    mascaraKey: src,
    anclajes: g.anclajes,
    traseraKey: null,
    favorita: false,
    estado: "listo",
    creadoEn: g.creadoEn,
    forma: { src, aspecto: g.aspecto },
    ajusteBase: g.ajusteBase,
  };
}

const guardadas = new Map<string, PrendaGuardada>();
const persistir = (id: string) => { const g = guardadas.get(id); if (g) void guardar(`prenda:${id}`, g); };

export const useArmario = create<EstadoArmario>()((set, get) => ({
  cargado: false,
  propias: [],
  sujeto: null,
  tieneOriginal: false,
  mostrarEjemplos: false,

  async cargar() {
    if (get().cargado) return;
    try {
      const filas = await leerTodo<PrendaGuardada>("prenda:");
      filas.forEach(([, g]) => guardadas.set(g.id, g));
      const propias = filas.map(([, g]) => aVisual(g)).sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
      const s = await leer<SujetoGuardado>("sujeto");
      set({
        propias,
        sujeto: s ? { src: URL.createObjectURL(s.imagen), aspecto: s.aspecto, keypoints: s.keypoints } : null,
        tieneOriginal: !!(await leer<SujetoGuardado>("sujeto_original")),
        mostrarEjemplos: false,
        cargado: true,
      });
    } catch (e) {
      console.warn("No se pudo abrir el almacenamiento local", e);
      set({ cargado: true });
    }
  },

  async agregarPrenda(p) {
    const g: PrendaGuardada = { ...p, id: `u_${nanoid(10)}`, creadoEn: new Date().toISOString() };
    guardadas.set(g.id, g);
    await guardar(`prenda:${g.id}`, g);
    const primera = get().propias.length === 0;
    set((s) => ({ propias: [aVisual(g), ...s.propias], ...(primera ? { mostrarEjemplos: false } : {}) }));
    if (primera) void guardar("pref:ejemplos", false);
    return g.id;
  },

  async borrarPrenda(id) {
    guardadas.delete(id);
    await borrar(`prenda:${id}`);
    set((s) => {
      const p = s.propias.find((x) => x.id === id);
      if (p) URL.revokeObjectURL(p.recorteKey);
      return { propias: s.propias.filter((x) => x.id !== id) };
    });
  },

  ajustarPrenda(id, ajuste) {
    const g = guardadas.get(id);
    if (g) { g.ajusteBase = ajuste; persistir(id); }
    set((s) => ({ propias: s.propias.map((p) => (p.id === id ? { ...p, ajusteBase: ajuste } : p)) }));
  },

  renombrarPrenda(id, nombre) {
    const g = guardadas.get(id);
    if (g) { g.nombre = nombre; persistir(id); }
    set((s) => ({ propias: s.propias.map((p) => (p.id === id ? { ...p, nombre } : p)) }));
  },

  async guardarSujeto(s) {
    await guardar("sujeto", s);
    const prev = get().sujeto;
    if (prev) URL.revokeObjectURL(prev.src);
    set({ sujeto: { src: URL.createObjectURL(s.imagen), aspecto: s.aspecto, keypoints: s.keypoints } });
  },

  async borrarSujeto() {
    await borrar("sujeto");
    await borrar("sujeto_original");
    const prev = get().sujeto;
    if (prev) URL.revokeObjectURL(prev.src);
    set({ sujeto: null, tieneOriginal: false });
  },

  async respaldarOriginal() {
    if (get().tieneOriginal) return;
    const actual = await leer<SujetoGuardado>("sujeto");
    if (!actual) return;
    await guardar("sujeto_original", actual);
    set({ tieneOriginal: true });
  },

  async volverAOriginal() {
    const o = await leer<SujetoGuardado>("sujeto_original");
    if (!o) return;
    await get().guardarSujeto(o);
    await borrar("sujeto_original");
    set({ tieneOriginal: false });
  },

  setMostrarEjemplos(v) {
    void guardar("pref:ejemplos", v);
    set({ mostrarEjemplos: v });
  },
}));

/** Busca una prenda (propia o de ejemplo). No es reactivo: los componentes se suscriben a `propias`. */
export function prendaPorId(id: string): PrendaVisual | undefined {
  const s = useArmario.getState();
  return s.propias.find((p) => p.id === id) ?? (s.mostrarEjemplos ? ARMARIO_DEMO.find((p) => p.id === id) : undefined);
}

/** Lista visible en el armario: tus prendas primero, ejemplos si están activados. */
export function usePrendasVisibles(): PrendaVisual[] {
  const propias = useArmario((s) => s.propias);
  const ejemplos = useArmario((s) => s.mostrarEjemplos);
  return ejemplos ? [...propias, ...ARMARIO_DEMO] : propias;
}

/** Sujeto activo: tu foto si la has subido; si no, el maniquí de ejemplo. */
const MANIQUI = { src: maniqui(), aspecto: SUJETO_ASPECTO, keypoints: KEYPOINTS_MANIQUI, propio: false } as const;
export function useSujetoActivo(): { src: string; aspecto: number; keypoints: KeypointsSujeto; propio: boolean } {
  const s = useArmario((x) => x.sujeto);
  return s ? { ...s, propio: true } : MANIQUI;
}
export function sujetoActivo() {
  const s = useArmario.getState().sujeto;
  return s ? { ...s, propio: true } : MANIQUI;
}

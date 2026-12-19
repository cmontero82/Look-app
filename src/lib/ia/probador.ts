"use client";
/**
 * Probador con IA gratuito: llama desde el navegador a demos públicas de
 * Hugging Face (Gradio) o a una URL propia (Colab/Kaggle con Gradio `share=True`).
 *
 * Las demos cambian de versión y de nombres de parámetros, así que no
 * dependemos de una firma fija: leemos la API de cada demo (view_api) y
 * rellenamos sus entradas por nombre y tipo de componente.
 *
 * Privacidad: solo se envían la foto de la persona y la de la prenda en el
 * momento en que el usuario pulsa «Generar», al servidor que ha elegido.
 */
import type { Capa } from "@/types/domain";

export type IdServidor = "idm" | "leffa" | "catvton" | "ootd" | "propio";

export interface Servidor {
  id: IdServidor;
  nombre: string;
  descripcion: string;
  /** Spaces que se prueban en orden si el anterior no carga. */
  espacios: string[];
  /** Capas que sabe vestir. */
  capas: Capa[];
}

const ARRIBA: Capa[] = ["base", "intermedia", "exterior"];

export const SERVIDORES: Servidor[] = [
  { id: "idm", nombre: "IDM-VTON", descripcion: "La mejor calidad en camisas, jerséis y chaquetas.", espacios: ["yisol/IDM-VTON"], capas: ARRIBA },
  { id: "leffa", nombre: "Leffa", descripcion: "Arriba, pantalones o vestidos. La más recomendable para pantalones.", espacios: ["franciszzj/Leffa"], capas: [...ARRIBA, "inferior"] },
  { id: "ootd", nombre: "OOTDiffusion", descripcion: "Arriba, pantalones o vestidos. Algo más lento.", espacios: ["levihsu/OOTDiffusion"], capas: [...ARRIBA, "inferior"] },
  { id: "catvton", nombre: "CatVTON", descripcion: "Parte de arriba, pantalones o conjunto completo.", espacios: ["zhengchong/CatVTON", "xiaozaa/catvton-flux-try-on"], capas: [...ARRIBA, "inferior"] },
  { id: "propio", nombre: "Mi Colab", descripcion: "Pega la dirección que te da el cuaderno de Colab (…gradio.live).", espacios: [], capas: [...ARRIBA, "inferior"] },
];

export interface Progreso { texto: string; fraccion?: number }

interface Parametro {
  parameter_name?: string | null;
  label?: string;
  component?: string;
  parameter_has_default?: boolean;
  parameter_default?: unknown;
  python_type?: { type?: string };
  type?: { enum?: unknown[] };
}
export interface Endpoint { parameters: Parametro[] }
export interface InfoApi { named_endpoints: Record<string, Endpoint>; unnamed_endpoints: Record<string, Endpoint> }

/** Pone la imagen sobre blanco en un lienzo 3:4 (lo que esperan estos modelos) sin deformarla. */
async function aLienzo34(src: string, alto = 1024): Promise<{ blob: Blob; caja: { x: number; y: number; w: number; h: number } }> {
  const bmp = await createImageBitmap(await (await fetch(src)).blob());
  const H = alto, W = Math.round(alto * 0.75);
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
  const e = Math.min((W * 0.94) / bmp.width, (H * 0.96) / bmp.height);
  const w = Math.round(bmp.width * e), h = Math.round(bmp.height * e);
  const caja = { x: Math.round((W - w) / 2), y: Math.round((H - h) / 2), w, h };
  ctx.drawImage(bmp, caja.x, caja.y, w, h);
  bmp.close();
  const blob = await new Promise<Blob>((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error("No se pudo preparar la imagen"))), "image/jpeg", 0.93));
  return { blob, caja: { x: caja.x / W, y: caja.y / H, w: w / W, h: h / H } };
}

/** Recorta del resultado el relleno que añadimos (las coordenadas van en fracción). */
async function quitarRelleno(blob: Blob, caja: { x: number; y: number; w: number; h: number }): Promise<Blob> {
  const bmp = await createImageBitmap(blob);
  const sx = Math.round(caja.x * bmp.width), sy = Math.round(caja.y * bmp.height);
  const sw = Math.round(caja.w * bmp.width), sh = Math.round(caja.h * bmp.height);
  const c = document.createElement("canvas");
  c.width = sw; c.height = sh;
  c.getContext("2d")!.drawImage(bmp, sx, sy, sw, sh, 0, 0, sw, sh);
  bmp.close();
  return new Promise<Blob>((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error("No se pudo leer el resultado"))), "image/jpeg", 0.95));
}

const nombreDe = (p: Parametro) => `${p.parameter_name ?? ""} ${p.label ?? ""}`.toLowerCase();
const esImagen = (p: Parametro) => /image|editor|file/i.test(p.component ?? "") || /filepath|image/i.test(p.python_type?.type ?? "");

function elegirEndpoint(info: InfoApi): { ruta: string | number; ep: Endpoint } {
  const nombrados = Object.entries(info.named_endpoints);
  const conDosImagenes = (ep: Endpoint) => ep.parameters.filter(esImagen).length >= 2;
  const preferidos = [/tryon|try_on|_vt$/, /submit/, /process_dc/, /process/, /generate|run|predict/];
  for (const re of preferidos) {
    const hit = nombrados.find(([n, ep]) => re.test(n) && conDosImagenes(ep));
    if (hit) return { ruta: hit[0], ep: hit[1] };
  }
  const cualquiera = nombrados.find(([, ep]) => conDosImagenes(ep));
  if (cualquiera) return { ruta: cualquiera[0], ep: cualquiera[1] };
  const sinNombre = Object.entries(info.unnamed_endpoints ?? {}).find(([, ep]) => conDosImagenes(ep));
  if (sinNombre) return { ruta: Number(sinNombre[0]), ep: sinNombre[1] };
  throw new Error("Esta demo no ofrece una forma de probar prendas desde fuera.");
}

/**
 * Busca en la respuesta la primera imagen que devuelva la demo. Las demos
 * antiguas devuelven solo la ruta del archivo en el servidor (path/name), sin url:
 * entonces se construye con la raíz del Space.
 */
export function primeraUrl(x: unknown, raiz = ""): string | null {
  const conRaiz = (ruta: string) => (/^https?:|^data:/.test(ruta) ? ruta : raiz ? `${raiz.replace(/\/$/, "")}/file=${ruta}` : null);
  if (!x) return null;
  if (typeof x === "string") return /^https?:|^data:image/.test(x) ? x : /^\/?(tmp|private|var)\/.*\.(png|jpe?g|webp)$/i.test(x) ? conRaiz(x) : null;
  if (Array.isArray(x)) { for (const y of x) { const u = primeraUrl(y, raiz); if (u) return u; } return null; }
  if (typeof x === "object") {
    const o = x as Record<string, unknown>;
    if (typeof o.url === "string" && o.url) return o.url;
    for (const k of ["path", "name"]) if (typeof o[k] === "string" && /\.(png|jpe?g|webp)$/i.test(o[k] as string)) { const u = conRaiz(o[k] as string); if (u) return u; }
    for (const k of ["image", "value", "composite", "background"]) { const u = primeraUrl(o[k], raiz); if (u) return u; }
    for (const v of Object.values(o)) { const u = primeraUrl(v, raiz); if (u) return u; }
  }
  return null;
}

function etiquetaCategoria(capa: Capa, opciones: unknown[] | undefined): string {
  const abajo = capa === "inferior";
  const ops = (opciones ?? []).map(String);
  const hit = ops.find((o) => (abajo ? /lower|bottom|pant/i : /upper|top/i).test(o));
  return hit ?? (abajo ? "lower" : "upper");
}

export interface PeticionPrueba {
  servidor: Servidor;
  urlPropia?: string;
  tokenHF?: string;
  personaSrc: string;
  prendaSrc: string;
  prendaNombre: string;
  capa: Capa;
  progreso: (p: Progreso) => void;
}

/** Devuelve la foto generada (sin el relleno añadido) y el Space que respondió. */
export async function probarConIA(req: PeticionPrueba): Promise<{ imagen: Blob; espacio: string }> {
  const { Client, handle_file } = await import("@gradio/client");
  const destinos = req.servidor.id === "propio" ? [req.urlPropia?.trim() ?? ""] : req.servidor.espacios;
  if (!destinos[0]) throw new Error("Pega primero la dirección de tu Colab.");

  req.progreso({ texto: "Preparando las fotos" });
  const [persona, prenda] = await Promise.all([aLienzo34(req.personaSrc), aLienzo34(req.prendaSrc)]);

  let ultimoError: unknown = null;
  for (const espacio of destinos) {
    try {
      req.progreso({ texto: `Conectando con ${req.servidor.nombre}` });
      const token = req.tokenHF?.trim().startsWith("hf_") ? (req.tokenHF.trim() as `hf_${string}`) : undefined;
      const cliente = await Client.connect(espacio, {
        hf_token: token,
        status_callback: (s) => {
          if (s.status === "sleeping") req.progreso({ texto: "La demo estaba dormida, despertándola (puede tardar un par de minutos)" });
          if (s.status === "error") ultimoError = new Error(s.detail ?? "La demo no está disponible");
        },
      });
      const info = (await cliente.view_api().catch(() => null)) as unknown as InfoApi | null;
      if (!info?.named_endpoints) throw new Error("Space no disponible: no publica su API");
      const { ruta, ep } = elegirEndpoint(info);

      const datos = construirDatos(ep, (esPrenda) => handle_file(esPrenda ? prenda.blob : persona.blob), req.prendaNombre, req.capa);

      req.progreso({ texto: "En cola" });
      const envio = cliente.submit(ruta, datos);
      let resultado: unknown = null;
      for await (const ev of envio) {
        if (ev.type === "status") {
          if (ev.stage === "error") throw new Error(typeof ev.message === "string" && ev.message ? ev.message : "La demo devolvió un error");
          if (ev.queue && ev.position != null && ev.position > 0) req.progreso({ texto: `En cola: ${ev.position} delante de ti` });
          else if (ev.stage === "pending" || ev.stage === "generating") req.progreso({ texto: "Generando (suele tardar 30–90 s)", fraccion: ev.progress_data?.[0]?.progress ?? undefined });
        } else if (ev.type === "data") {
          resultado = ev.data;
          break;
        }
      }
      const cfg = (cliente as unknown as { config?: { root?: string; api_prefix?: string } }).config;
      const raiz = (cfg?.root ?? "") + (cfg?.api_prefix ?? "");
      const url = primeraUrl(resultado, raiz);
      if (!url) throw new Error(`La demo no devolvió ninguna imagen. Respuesta: ${JSON.stringify(resultado)?.slice(0, 160) ?? "vacía"}`);
      req.progreso({ texto: "Descargando el resultado" });
      const r = await fetch(url, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
      if (!r.ok) throw new Error(`No se pudo descargar el resultado (${r.status})`);
      return { imagen: await quitarRelleno(await r.blob(), persona.caja), espacio };
    } catch (e) {
      ultimoError = e;
      console.warn("Probador IA:", espacio, e);
    }
  }
  throw traducirError(ultimoError);
}

/** Rellena las entradas de la demo por nombre y tipo de componente. */
export function construirDatos(ep: Endpoint, archivo: (esPrenda: boolean) => unknown, prendaNombre: string, capa: Capa): unknown[] {
  let imagenesPuestas = 0;
  return ep.parameters.map((p) => {
    const n = nombreDe(p);
    const comp = (p.component ?? "").toLowerCase();
    if (esImagen(p)) {
      const esPrenda = /garm|cloth|garment|condition|prenda/.test(n) || (imagenesPuestas > 0 && !/person|human|vton|model|dict|people/.test(n));
      imagenesPuestas++;
      const f = archivo(esPrenda);
      return comp.includes("editor") ? { background: f, layers: [], composite: null } : f;
    }
    if (comp === "textbox" || /garment_des|description|prompt/.test(n)) return prendaNombre || "garment";
    if (/category|cloth_type|garment_type|tipo/.test(n)) return etiquetaCategoria(capa, p.type?.enum);
    if (/model_type/.test(n)) {
      const ops = (p.type?.enum ?? []).map(String);
      const dc = ops.find((o) => /dress_code|dresscode/i.test(o));
      const hd = ops.find((o) => /viton/i.test(o));
      return capa === "inferior" ? (dc ?? p.parameter_default) : (hd ?? p.parameter_default);
    }
    if (/show_type/.test(n)) return (p.type?.enum?.map(String).find((o) => /result only/i.test(o))) ?? p.parameter_default;
    if (/crop/.test(n)) return false;
    if (/auto|mask|is_checked/.test(n) && comp === "checkbox") return true;
    if (/n_samples|samples|num_images/.test(n)) return 1;
    if (/random/.test(n)) return false;
    if (/seed/.test(n)) return 42;
    return p.parameter_has_default ? p.parameter_default : null;
  });
}

export function elegirEndpointPublico(info: InfoApi) { return elegirEndpoint(info); }

function traducirError(e: unknown): Error {
  const m = e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : String(e ?? "");
  if (/quota|zerogpu|exceeded|GPU limit/i.test(m)) return new Error("Se ha acabado el cupo gratuito de GPU de esta demo por hoy. Prueba otra demo, añade tu token gratuito de Hugging Face o espera unas horas.");
  if (/no devolvió ninguna imagen/.test(m)) return new Error(m);
  if (/paused|runtime error|not found|404|could not resolve|Could not get|space metadata|no disponible|named_endpoints|undefined is not/i.test(m)) return new Error("Esta demo no está disponible ahora mismo. Elige otra del selector.");
  if (/fetch|network|Failed to fetch|cors/i.test(m)) return new Error("No se pudo conectar con la demo. Comprueba la conexión o prueba otra.");
  return new Error(m || "La demo no ha respondido. Prueba otra del selector.");
}

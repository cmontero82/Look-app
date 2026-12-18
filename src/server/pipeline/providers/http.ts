/**
 * Proveedor genérico por HTTP para un worker GPU propio o una API gestionada.
 * Contrato: POST multipart con imágenes PNG + JSON de parámetros → PNG o binario.
 * El worker puede envolver cualquier modelo (VTON por difusión, editores
 * multimodales tipo Kontext/Qwen-Edit, reconstrucción LHM-like, SAM…).
 */
import sharp from "sharp";
import type { ImagenRGBA, MotorAvatar3D, MotorMultivista, MotorVTON } from "../types";

async function aPng(img: ImagenRGBA) {
  return sharp(img.data, { raw: { width: img.ancho, height: img.alto, channels: 4 } }).png().toBuffer();
}
async function dePng(buf: ArrayBuffer): Promise<ImagenRGBA> {
  const { data, info } = await sharp(Buffer.from(buf)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, ancho: info.width, alto: info.height };
}

async function llamar(endpoint: string, clave: string, campos: Record<string, Buffer | string>, timeoutMs = 90_000) {
  const form = new FormData();
  for (const [k, v] of Object.entries(campos)) {
    if (typeof v === "string") form.set(k, v);
    else form.set(k, new Blob([new Uint8Array(v)], { type: "image/png" }), `${k}.png`);
  }
  const r = await fetch(endpoint, {
    method: "POST",
    body: form,
    headers: { Authorization: `Bearer ${clave}` },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!r.ok) throw new Error(`Proveedor ${endpoint} respondió ${r.status}`);
  return r.arrayBuffer();
}

export function vtonHttp(endpoint: string, clave: string, version: string, costeEur: number): MotorVTON {
  return {
    version,
    costeEur,
    async probar(e) {
      const campos: Record<string, Buffer | string> = {
        sujeto: await aPng(e.sujeto),
        proteccion: await aPng(e.mascaraProteccion),
        params: JSON.stringify({ angulo: e.angulo, semilla: e.semilla, prendas: e.prendas.map((p) => ({ categoria: p.categoria, capa: p.capa, estilo: p.estilo })) }),
      };
      for (const [i, p] of e.prendas.entries()) campos[`prenda_${i}`] = await aPng(p.recorte);
      return dePng(await llamar(`${endpoint}/vton`, clave, campos));
    },
  };
}

export function multivistaHttp(endpoint: string, clave: string, costeEur: number): MotorMultivista {
  return {
    costeEur,
    async generar({ vistas, objetivo, azimut }) {
      const campos: Record<string, Buffer | string> = { params: JSON.stringify({ objetivo, azimut }) };
      for (const [a, img] of Object.entries(vistas)) if (img) campos[`vista_${a}`] = await aPng(img);
      return dePng(await llamar(`${endpoint}/multiview`, clave, campos));
    },
  };
}

export function avatar3dHttp(endpoint: string, clave: string, costeEur: number): MotorAvatar3D {
  return {
    costeEur,
    async reconstruir(vistas) {
      const campos: Record<string, Buffer | string> = { params: JSON.stringify({ formato: "splat" }) };
      for (const [a, img] of Object.entries(vistas)) if (img) campos[`vista_${a}`] = await aPng(img);
      return { formato: "splat", datos: Buffer.from(await llamar(`${endpoint}/avatar3d`, clave, campos, 240_000)) };
    },
  };
}

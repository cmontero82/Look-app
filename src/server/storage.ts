/**
 * Almacenamiento de objetos. Interfaz mínima; implementación en memoria para dev.
 * Producción: S3/R2 con bucket privado, cifrado en reposo y URLs firmadas de 5 min.
 * Convención de claves:
 *   u/{usuario}/originales/...   ← borrables bajo demanda / automáticamente
 *   u/{usuario}/prendas/{id}/recorte.webp, mascara.png
 *   u/{usuario}/perfiles/{id}/{angulo}-recorte.webp, -proteccion.png
 *   renders/{hh}/{comboHash}/{tipo}-{angulo}.webp   ← caché compartible por hash
 */
export interface Almacen {
  put(clave: string, datos: Buffer, tipo: string): Promise<void>;
  get(clave: string): Promise<Buffer | null>;
  borrarPrefijo(prefijo: string): Promise<number>;
  urlFirmada(clave: string, segundos?: number): Promise<string>;
}

const g = globalThis as unknown as { __almacen?: Map<string, { datos: Buffer; tipo: string }> };
const mem = (g.__almacen ??= new Map());

export const almacen: Almacen = {
  async put(clave, datos, tipo) { mem.set(clave, { datos, tipo }); },
  async get(clave) { return mem.get(clave)?.datos ?? null; },
  async borrarPrefijo(prefijo) {
    let n = 0;
    for (const k of mem.keys()) if (k.startsWith(prefijo)) { mem.delete(k); n++; }
    return n;
  },
  async urlFirmada(clave) {
    const o = mem.get(clave);
    return o ? `data:${o.tipo};base64,${o.datos.toString("base64")}` : "";
  },
};

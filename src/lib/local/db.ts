"use client";
/**
 * Almacén local en IndexedDB: tu foto y tus prendas se guardan SOLO en este
 * dispositivo (no se suben a ningún servidor en esta fase).
 */
const NOMBRE = "looks";
const TIENDA = "objetos";

function abrir(): Promise<IDBDatabase> {
  return new Promise((ok, ko) => {
    const r = indexedDB.open(NOMBRE, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(TIENDA);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
}

async function tx<T>(modo: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await abrir();
  return new Promise((ok, ko) => {
    const t = db.transaction(TIENDA, modo);
    const req = f(t.objectStore(TIENDA));
    t.oncomplete = () => { ok(req.result); db.close(); };
    t.onerror = () => { ko(t.error); db.close(); };
  });
}

export const guardar = (clave: string, valor: unknown) => tx("readwrite", (s) => s.put(valor, clave));
export const leer = <T>(clave: string) => tx<T | undefined>("readonly", (s) => s.get(clave) as IDBRequest<T | undefined>);
export const borrar = (clave: string) => tx("readwrite", (s) => s.delete(clave));
export async function leerTodo<T>(prefijo: string): Promise<Array<[string, T]>> {
  const claves = (await tx("readonly", (s) => s.getAllKeys())) as string[];
  const out: Array<[string, T]> = [];
  for (const k of claves.filter((k) => k.startsWith(prefijo))) {
    const v = await leer<T>(k);
    if (v !== undefined) out.push([k, v]);
  }
  return out;
}

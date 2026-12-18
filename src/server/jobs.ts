/**
 * Cola de trabajos mínima en memoria con eventos de progreso (para SSE).
 * En producción: sustituir por una cola duradera (BullMQ/Redis, Inngest, Cloud Tasks…)
 * manteniendo esta misma interfaz.
 */
import { EventEmitter } from "node:events";
import { nanoid } from "nanoid";
import type { EtapaPipeline } from "@/types/domain";

export interface EventoTrabajo { etapa: EtapaPipeline; progreso: number; resultado?: unknown; error?: string }

interface Trabajo { id: string; ultimo: EventoTrabajo; bus: EventEmitter }

const g = globalThis as unknown as { __trabajos?: Map<string, Trabajo> };
const trabajos = (g.__trabajos ??= new Map());

export function crearTrabajo(ejecutar: (emitir: (e: EventoTrabajo) => void) => Promise<void>): string {
  const id = nanoid(12);
  const t: Trabajo = { id, ultimo: { etapa: "subiendo", progreso: 0 }, bus: new EventEmitter() };
  trabajos.set(id, t);
  const emitir = (e: EventoTrabajo) => { t.ultimo = e; t.bus.emit("evento", e); };
  queueMicrotask(() => {
    ejecutar(emitir).catch((err: unknown) => emitir({ etapa: t.ultimo.etapa, progreso: t.ultimo.progreso, error: err instanceof Error ? err.message : String(err) }));
  });
  setTimeout(() => trabajos.delete(id), 10 * 60_000).unref?.();
  return id;
}

export function suscribir(id: string, f: (e: EventoTrabajo) => void): (() => void) | null {
  const t = trabajos.get(id);
  if (!t) return null;
  f(t.ultimo);
  t.bus.on("evento", f);
  return () => t.bus.off("evento", f);
}

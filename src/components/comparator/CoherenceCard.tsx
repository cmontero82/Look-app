"use client";
import { useMemo } from "react";
import type { ItemLook } from "@/types/domain";
import { evaluarLook, etiquetaFormalidad } from "@/lib/coherence";
import { prendaPorId } from "@/store/armario";

/** Asistente de coherencia: discreto, plegable y siempre explicable. */
export function CoherenceCard({ items }: { items: ItemLook[] }) {
  const informe = useMemo(
    () => evaluarLook(items.filter((i) => i.visible).flatMap((i) => prendaPorId(i.prendaId) ?? [])),
    [items],
  );
  const barra = (v: number) => (
    <div className="h-1 w-full overflow-hidden rounded-full bg-black/[0.06]">
      <div className={`h-full rounded-full ${v >= 75 ? "bg-ok" : v >= 50 ? "bg-aviso" : "bg-red-500"}`} style={{ width: `${v}%` }} />
    </div>
  );
  return (
    <details className="group rounded-2xl bg-black/[0.03] px-4 py-3 text-[12px]">
      <summary className="flex cursor-pointer list-none items-center justify-between">
        <span className="font-medium">Coherencia · {informe.puntuacion}</span>
        <span className="text-tenue">{etiquetaFormalidad(informe.formalidad.media)}</span>
      </summary>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <div><div className="mb-1 text-tenue">Color</div>{barra(informe.color)}</div>
        <div><div className="mb-1 text-tenue">Formalidad</div>{barra(informe.formalidad.puntuacion)}</div>
        <div><div className="mb-1 text-tenue">Calzado</div>{barra(informe.calzado)}</div>
      </div>
      {informe.observaciones.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {informe.observaciones.map((o, k) => (
            <li key={k} className="flex gap-2 leading-snug">
              <span className={o.severidad === "aviso" ? "text-aviso" : "text-tenue"}>●</span>
              <span>{o.texto}</span>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

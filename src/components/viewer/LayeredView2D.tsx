"use client";
/**
 * Visor 2D por capas (Fase 1 y fallback universal).
 * DOM puro: cada prenda es un <img> posicionado → 60 fps incluso en móviles modestos,
 * accesible y sin coste de inferencia.
 */
import { memo } from "react";
import type { Iluminacion, ItemLook } from "@/types/domain";
import { colocarPrenda, zCapa, type KeypointsSujeto } from "@/lib/layers";
import { prendaPorId, useArmario } from "@/store/armario";
import { LUCES } from "./lighting";

interface Props {
  sujetoSrc: string;
  sujetoAspecto: number;
  keypoints: KeypointsSujeto;
  items: ItemLook[];
  iluminacion: Iluminacion;
  className?: string;
}

export const LayeredView2D = memo(function LayeredView2D({ sujetoSrc, sujetoAspecto, keypoints, items, iluminacion, className }: Props) {
  const luz = LUCES[iluminacion];
  useArmario((s) => s.propias); // re-render al ajustar o borrar prendas
  useArmario((s) => s.mostrarEjemplos);
  return (
    <div className={`relative h-full w-full ${className ?? ""}`} style={{ background: luz.fondo }}>
      <div
        className="absolute left-1/2 top-1/2 h-[92%] -translate-x-1/2 -translate-y-1/2"
        style={{ aspectRatio: String(sujetoAspecto), filter: luz.cssFilter }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sujetoSrc} alt="" className="absolute inset-0 h-full w-full select-none" draggable={false} />
        {items
          .filter((i) => i.visible)
          .map((i) => {
            const p = prendaPorId(i.prendaId);
            if (!p) return null;
            const c = colocarPrenda(keypoints, p.capa, p.forma.aspecto, p.anclajes, i.ajuste ?? p.ajusteBase);
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i.prendaId}
                src={p.recorteKey}
                alt={p.nombre}
                draggable={false}
                className="absolute max-w-none select-none transition-[left,top,width] duration-300 ease-out"
                style={{
                  left: `${c.x * 100}%`,
                  top: `${c.y * 100}%`,
                  width: `${c.w * 100}%`,
                  zIndex: zCapa(p.capa, i.estilo),
                }}
              />
            );
          })}
      </div>
      {/* sombra de contacto */}
      <div className="pointer-events-none absolute bottom-[3%] left-1/2 h-4 w-1/3 -translate-x-1/2 rounded-full bg-black/10 blur-md" />
    </div>
  );
});

"use client";
import { useRef, useState, type ReactNode } from "react";

/** Deslizador antes/después: superpone A y B y revela B al arrastrar. */
export function BeforeAfterSlider({ a, b, etiquetaA = "A", etiquetaB = "B" }: { a: ReactNode; b: ReactNode; etiquetaA?: string; etiquetaB?: string }) {
  const [pos, setPos] = useState(0.5);
  const ref = useRef<HTMLDivElement>(null);
  const mover = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos(Math.min(1, Math.max(0, (clientX - r.left) / r.width)));
  };
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden rounded-[var(--radius-tarjeta)]">
      <div className="absolute inset-0">{a}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos * 100}%)` }}>{b}</div>
      <div
        role="slider"
        aria-label="Comparar A y B"
        aria-valuenow={Math.round(pos * 100)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 0.05));
          if (e.key === "ArrowRight") setPos((p) => Math.min(1, p + 0.05));
        }}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); mover(e.clientX); }}
        onPointerMove={(e) => e.buttons === 1 && mover(e.clientX)}
        className="absolute inset-y-0 z-10 w-10 -translate-x-1/2 cursor-ew-resize touch-none"
        style={{ left: `${pos * 100}%` }}
      >
        <div className="mx-auto h-full w-0.5 bg-white shadow" />
        <div className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[12px] shadow-md">⇆</div>
      </div>
      <span className="vidrio absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium">{etiquetaA}</span>
      <span className="vidrio absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium">{etiquetaB}</span>
    </div>
  );
}

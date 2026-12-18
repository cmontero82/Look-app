"use client";
import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`tarjeta ${className}`}>{children}</div>;
}

export function Boton({ variante = "suave", className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: "primario" | "suave" | "fantasma" }) {
  const v = {
    primario: "bg-acento text-white hover:brightness-110",
    suave: "bg-black/[0.05] text-tinta hover:bg-black/[0.08]",
    fantasma: "text-acento hover:bg-acento/10",
  }[variante];
  return (
    <button
      {...p}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[var(--radius-control)] px-3.5 text-[13px] font-medium transition active:scale-[0.97] disabled:opacity-40 ${v} ${className}`}
    />
  );
}

export function Segmentado<T extends string>({ opciones, valor, onCambio, className = "" }: { opciones: Array<{ valor: T; etiqueta: string }>; valor: T; onCambio: (v: T) => void; className?: string }) {
  return (
    <div role="radiogroup" className={`inline-flex rounded-[10px] bg-black/[0.06] p-0.5 ${className}`}>
      {opciones.map((o) => (
        <button
          key={o.valor}
          role="radio"
          aria-checked={valor === o.valor}
          onClick={() => onCambio(o.valor)}
          className={`h-7 rounded-[8px] px-3 text-[12px] font-medium transition ${valor === o.valor ? "bg-white shadow-sm" : "text-tenue hover:text-tinta"}`}
        >
          {o.etiqueta}
        </button>
      ))}
    </div>
  );
}

export function Chip({ activo, children, onClick, title }: { activo?: boolean; children: ReactNode; onClick?: () => void; title?: string }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] transition ${activo ? "border-transparent bg-tinta text-white" : "border-linea bg-white text-tinta hover:border-black/20"}`}
    >
      {children}
    </button>
  );
}

/** Ventana modal flotante tipo "sheet": desde abajo en móvil, centrada en escritorio. */
export function Sheet({ abierto, onCerrar, titulo, children }: { abierto: boolean; onCerrar: () => void; titulo: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);
  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(e) => e.target === ref.current && onCerrar()}
      className="m-0 mt-auto w-full max-w-none rounded-t-[28px] bg-white p-0 shadow-[var(--shadow-flotante)] backdrop:bg-black/25 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-lg sm:rounded-[28px]"
    >
      <div className="flex items-center justify-between px-6 pb-2 pt-5">
        <h2 className="text-[17px] font-semibold">{titulo}</h2>
        <button onClick={onCerrar} aria-label="Cerrar" className="grid h-8 w-8 place-items-center rounded-full bg-black/[0.06] text-tenue hover:bg-black/10">
          ✕
        </button>
      </div>
      <div className="px-6 pb-6">{children}</div>
    </dialog>
  );
}

/** Indicador de progreso por etapas (estados de carga del pipeline). */
export function Etapas({ etapas, actual }: { etapas: string[]; actual: number }) {
  return (
    <ol className="space-y-2">
      {etapas.map((e, i) => (
        <li key={e} className="flex items-center gap-3 text-[13px]">
          <span
            className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${i < actual ? "bg-ok text-white" : i === actual ? "animate-pulse bg-acento text-white" : "bg-black/[0.06] text-tenue"}`}
          >
            {i < actual ? "✓" : i + 1}
          </span>
          <span className={i <= actual ? "text-tinta" : "text-tenue"}>{e}</span>
        </li>
      ))}
    </ol>
  );
}

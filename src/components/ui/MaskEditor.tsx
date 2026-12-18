"use client";
/**
 * Editor de recorte: corrige a mano lo que el recorte automático hizo mal.
 *  - Quitar objeto: toca algo suelto (una mochila, una silla) y desaparece entero.
 *  - Borrar: pincel que quita lo que sobra pegado a ti.
 *  - Recuperar: pincel que devuelve partes de la foto original (un brazo cortado).
 */
import { useEffect, useRef, useState } from "react";
import { Boton, Segmentado } from "./primitives";

type Modo = "objeto" | "borrar" | "recuperar";

interface Props {
  original: HTMLCanvasElement;
  recorte: HTMLCanvasElement;
  onListo: (c: HTMLCanvasElement) => void;
  onCancelar?: () => void;
}

/** Quita la región opaca conectada al píxel (x, y). Devuelve la fracción de lo opaco que se ha quitado. */
function quitarRegion(ctx: CanvasRenderingContext2D, x: number, y: number): number {
  const { width: w, height: h } = ctx.canvas;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const opaco = (i: number) => d[i * 4 + 3]! > 24;
  const inicio = y * w + x;
  if (!opaco(inicio)) return 0;
  let totalOpaco = 0;
  for (let i = 0; i < w * h; i++) if (opaco(i)) totalOpaco++;
  const visto = new Uint8Array(w * h);
  const pila = new Int32Array(w * h);
  let n = 0, quitados = 0;
  pila[n++] = inicio;
  visto[inicio] = 1;
  while (n) {
    const i = pila[--n]!;
    d[i * 4 + 3] = 0;
    quitados++;
    const px = i % w, py = (i / w) | 0;
    if (px > 0 && !visto[i - 1] && opaco(i - 1)) { visto[i - 1] = 1; pila[n++] = i - 1; }
    if (px < w - 1 && !visto[i + 1] && opaco(i + 1)) { visto[i + 1] = 1; pila[n++] = i + 1; }
    if (py > 0 && !visto[i - w] && opaco(i - w)) { visto[i - w] = 1; pila[n++] = i - w; }
    if (py < h - 1 && !visto[i + w] && opaco(i + w)) { visto[i + w] = 1; pila[n++] = i + w; }
  }
  const fraccion = quitados / Math.max(1, totalOpaco);
  if (fraccion <= 0.5) ctx.putImageData(img, 0, 0);
  return fraccion;
}

export function MaskEditor({ original, recorte, onListo, onCancelar }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fondoRef = useRef<HTMLCanvasElement>(null);
  const [modo, setModo] = useState<Modo>("objeto");
  const [pincel, setPincel] = useState(28);
  const [aviso, setAviso] = useState<string | null>(null);
  const historial = useRef<ImageData[]>([]);
  const [nHist, setNHist] = useState(0);
  const ultimo = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const c = ref.current!, f = fondoRef.current!;
    c.width = f.width = recorte.width;
    c.height = f.height = recorte.height;
    c.getContext("2d", { willReadFrequently: true })!.drawImage(recorte, 0, 0);
    f.getContext("2d")!.drawImage(original, 0, 0, f.width, f.height);
    historial.current = [];
    setNHist(0);
  }, [original, recorte]);

  const ctx = () => ref.current!.getContext("2d", { willReadFrequently: true })!;
  const guardarPaso = () => {
    const c = ref.current!;
    historial.current.push(ctx().getImageData(0, 0, c.width, c.height));
    if (historial.current.length > 12) historial.current.shift();
    setNHist(historial.current.length);
  };
  const deshacer = () => {
    const prev = historial.current.pop();
    if (prev) ctx().putImageData(prev, 0, 0);
    setNHist(historial.current.length);
  };

  const aLienzo = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return {
      x: Math.round(((e.clientX - r.left) / r.width) * ref.current!.width),
      y: Math.round(((e.clientY - r.top) / r.height) * ref.current!.height),
      escala: ref.current!.width / r.width,
    };
  };

  // Radio en píxeles del lienzo para que el pincel mida lo mismo en pantalla.
  const trazo = (x0: number, y0: number, x1: number, y1: number, escala: number) => {
    const c = ctx();
    const radio = (pincel / 2) * escala;
    const pasos = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (radio / 2)));
    for (let k = 0; k <= pasos; k++) {
      const x = x0 + ((x1 - x0) * k) / pasos, y = y0 + ((y1 - y0) * k) / pasos;
      c.save();
      c.beginPath();
      c.arc(x, y, radio, 0, Math.PI * 2);
      c.clip();
      if (modo === "borrar") {
        c.clearRect(x - radio, y - radio, radio * 2, radio * 2);
      } else {
        c.drawImage(original, 0, 0, c.canvas.width, c.canvas.height);
      }
      c.restore();
    }
  };

  function alPulsar(e: React.PointerEvent) {
    const p = aLienzo(e);
    setAviso(null);
    if (modo === "objeto") {
      guardarPaso();
      const f = quitarRegion(ctx(), p.x, p.y);
      if (f === 0) { historial.current.pop(); setNHist(historial.current.length); setAviso("Ahí no hay nada que quitar."); }
      if (f > 0.5) { historial.current.pop(); setNHist(historial.current.length); setAviso("Eso está unido a ti. Usa el pincel Borrar para separarlo."); }
      return;
    }
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    guardarPaso();
    ultimo.current = { x: p.x, y: p.y };
    trazo(p.x, p.y, p.x, p.y, p.escala);
  }

  function alMover(e: React.PointerEvent) {
    if (!ultimo.current || modo === "objeto") return;
    const p = aLienzo(e);
    trazo(ultimo.current.x, ultimo.current.y, p.x, p.y, p.escala);
    ultimo.current = { x: p.x, y: p.y };
  }

  return (
    <div className="space-y-3">
      <Segmentado<Modo>
        valor={modo}
        onCambio={setModo}
        opciones={[{ valor: "objeto", etiqueta: "Quitar objeto" }, { valor: "borrar", etiqueta: "Borrar" }, { valor: "recuperar", etiqueta: "Recuperar" }]}
      />
      <p className="text-[12px] text-tenue">
        {modo === "objeto" && "Toca algo que sobre (una mochila, una silla…) y se quita entero."}
        {modo === "borrar" && "Pasa el dedo por lo que sobre y esté pegado a ti."}
        {modo === "recuperar" && "Pasa el dedo por lo que falte (un brazo, un pie) y vuelve de la foto original."}
      </p>
      <div className="relative mx-auto grid w-fit place-items-center overflow-hidden rounded-2xl bg-[repeating-conic-gradient(#ececef_0_25%,#fff_0_50%)] bg-[length:16px_16px]">
        <canvas ref={fondoRef} className={`absolute inset-0 h-full w-full transition-opacity ${modo === "recuperar" ? "opacity-30" : "opacity-0"}`} />
        <canvas
          ref={ref}
          onPointerDown={alPulsar}
          onPointerMove={alMover}
          onPointerUp={() => (ultimo.current = null)}
          onPointerCancel={() => (ultimo.current = null)}
          className="relative block max-h-[55vh] w-auto max-w-full touch-none"
          style={{ cursor: modo === "objeto" ? "pointer" : "crosshair" }}
        />
      </div>
      {modo !== "objeto" && (
        <label className="flex items-center gap-3 text-[12px]">
          <span className="text-tenue">Pincel</span>
          <input type="range" min={8} max={80} value={pincel} onChange={(e) => setPincel(+e.target.value)} className="flex-1 accent-[var(--color-acento)]" />
        </label>
      )}
      {aviso && <p className="text-[12px] text-aviso">{aviso}</p>}
      <div className="flex justify-end gap-2">
        {onCancelar && <Boton onClick={onCancelar}>Cancelar</Boton>}
        <Boton onClick={deshacer} disabled={nHist === 0}>Deshacer</Boton>
        <Boton variante="primario" onClick={() => onListo(ref.current!)}>Listo</Boton>
      </div>
    </div>
  );
}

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

/**
 * Varita mágica: quita los píxeles conectados al toque que tengan un color parecido
 * (tolerancia en distancia RGB). Así una mochila detrás de la pierna se quita a
 * cada lado sin llevarse la pierna. Devuelve la fracción de lo opaco que se quitaría.
 */
function quitarRegion(ctx: CanvasRenderingContext2D, x: number, y: number, tolerancia: number): number {
  const { width: w, height: h } = ctx.canvas;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const inicio = y * w + x;
  if (x < 0 || y < 0 || x >= w || y >= h || d[inicio * 4 + 3]! <= 24) return 0;
  const r0 = d[inicio * 4]!, g0 = d[inicio * 4 + 1]!, b0 = d[inicio * 4 + 2]!;
  const t2 = tolerancia * tolerancia;
  const valido = (i: number) => {
    const o = i * 4;
    if (d[o + 3]! <= 24) return false;
    const dr = d[o]! - r0, dg = d[o + 1]! - g0, db = d[o + 2]! - b0;
    return dr * dr + dg * dg + db * db <= t2;
  };
  let totalOpaco = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i]! > 24) totalOpaco++;
  const visto = new Uint8Array(w * h);
  const pila = new Int32Array(w * h);
  const quitar: number[] = [];
  let n = 0;
  pila[n++] = inicio;
  visto[inicio] = 1;
  while (n) {
    const i = pila[--n]!;
    quitar.push(i);
    const px = i % w, py = (i / w) | 0;
    if (px > 0 && !visto[i - 1] && valido(i - 1)) { visto[i - 1] = 1; pila[n++] = i - 1; }
    if (px < w - 1 && !visto[i + 1] && valido(i + 1)) { visto[i + 1] = 1; pila[n++] = i + 1; }
    if (py > 0 && !visto[i - w] && valido(i - w)) { visto[i - w] = 1; pila[n++] = i - w; }
    if (py < h - 1 && !visto[i + w] && valido(i + w)) { visto[i + w] = 1; pila[n++] = i + w; }
  }
  const fraccion = quitar.length / Math.max(1, totalOpaco);
  if (fraccion <= 0.5) {
    for (const i of quitar) d[i * 4 + 3] = 0;
    // Suaviza 1 px alrededor para no dejar un borde duro.
    for (const i of quitar) {
      const px = i % w;
      for (const v of [i - 1, i + 1, i - w, i + w]) {
        if (v < 0 || v >= w * h || (v % w === 0 && px === w - 1) || (px === 0 && v % w === w - 1)) continue;
        if (d[v * 4 + 3]! > 24) d[v * 4 + 3] = Math.min(d[v * 4 + 3]!, 140);
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  return fraccion;
}

export function MaskEditor({ original, recorte, onListo, onCancelar }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fondoRef = useRef<HTMLCanvasElement>(null);
  const [modo, setModo] = useState<Modo>("objeto");
  const [pincel, setPincel] = useState(28);
  const [tolerancia, setTolerancia] = useState(45);
  const [zoom, setZoom] = useState(1);
  // Goma desplazada: el pincel queda por encima del dedo para ver lo que borras.
  const [desplazada, setDesplazada] = useState(true);
  const [cursor, setCursor] = useState<{ x: number; y: number; activo: boolean } | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const historial = useRef<ImageData[]>([]);
  const [nHist, setNHist] = useState(0);
  const ultimo = useRef<{ x: number; y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Dos dedos = desplazarse por la imagen ampliada (un dedo dibuja).
  const dedos = useRef(new Map<number, { x: number; y: number }>());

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

  const DESPLAZAMIENTO = 80; // px en pantalla por encima del dedo
  const aLienzo = (e: React.PointerEvent, conDesplazamiento = false) => {
    const r = ref.current!.getBoundingClientRect();
    const dy = conDesplazamiento && desplazada && e.pointerType !== "mouse" ? DESPLAZAMIENTO : 0;
    const cx = e.clientX - r.left, cy = e.clientY - r.top - dy;
    return {
      x: Math.round((cx / r.width) * ref.current!.width),
      y: Math.round((cy / r.height) * ref.current!.height),
      escala: ref.current!.width / r.width,
      css: { x: cx, y: cy },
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
    dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.current.size > 1) {
      // Segundo dedo: era un gesto de desplazamiento, se deshace el trazo empezado.
      if (ultimo.current) { deshacer(); ultimo.current = null; }
      return;
    }
    const p = aLienzo(e);
    setAviso(null);
    if (modo === "objeto") {
      guardarPaso();
      const f = quitarRegion(ctx(), p.x, p.y, tolerancia);
      if (f === 0) { historial.current.pop(); setNHist(historial.current.length); setAviso("Ahí no hay nada que quitar."); }
      if (f > 0.5) { historial.current.pop(); setNHist(historial.current.length); setAviso("Eso se parece demasiado a ti. Baja la tolerancia o usa el pincel Borrar."); }
      return;
    }
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const q = aLienzo(e, true);
    guardarPaso();
    ultimo.current = { x: q.x, y: q.y };
    setCursor({ ...q.css, activo: true });
    trazo(q.x, q.y, q.x, q.y, q.escala);
  }

  function alMover(e: React.PointerEvent) {
    const previo = dedos.current.get(e.pointerId);
    if (previo && dedos.current.size > 1) {
      const sc = scrollRef.current;
      if (sc) { sc.scrollLeft -= (e.clientX - previo.x) / 2; sc.scrollTop -= (e.clientY - previo.y) / 2; }
      dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      return;
    }
    if (modo === "objeto") return;
    const p = aLienzo(e, true);
    if (!ultimo.current) { if (e.pointerType === "mouse") setCursor({ ...p.css, activo: false }); return; }
    setCursor({ ...p.css, activo: true });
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
        {modo === "objeto" && "Toca lo que sobre (una mochila, una silla…) y se quita todo lo de ese color. Si asoma por varios lados, toca en cada uno."}
        {modo === "borrar" && "Pasa el dedo por lo que sobre. El círculo rojo marca lo que borras: queda por encima del dedo para que lo veas."}
        {modo === "recuperar" && "Pasa el dedo por lo que falte (un brazo, un pie) y vuelve de la foto original."}
      </p>
      <div ref={scrollRef} className="max-h-[55vh] overflow-auto rounded-2xl">
      <div className="relative mx-auto grid w-fit place-items-center overflow-hidden rounded-2xl bg-[repeating-conic-gradient(#ececef_0_25%,#fff_0_50%)] bg-[length:16px_16px]">
        <canvas ref={fondoRef} className={`absolute inset-0 h-full w-full transition-opacity ${modo === "recuperar" ? "opacity-30" : "opacity-0"}`} />
        <canvas
          ref={ref}
          onPointerDown={alPulsar}
          onPointerMove={alMover}
          onPointerUp={(e) => { dedos.current.delete(e.pointerId); ultimo.current = null; setCursor((c) => (c ? { ...c, activo: false } : c)); }}
          onPointerCancel={(e) => { dedos.current.delete(e.pointerId); ultimo.current = null; }}
          className="relative block w-auto max-w-none touch-none"
          style={{ cursor: modo === "objeto" ? "pointer" : "none", height: `calc(55vh * ${zoom})` }}
        />
        {cursor && modo !== "objeto" && (
          <div
            aria-hidden
            className={`pointer-events-none absolute rounded-full border-2 ${modo === "borrar" ? "border-red-500 bg-red-500/15" : "border-acento bg-acento/15"} ${cursor.activo ? "" : "opacity-70"}`}
            style={{ width: pincel, height: pincel, left: cursor.x - pincel / 2, top: cursor.y - pincel / 2, boxShadow: "0 0 0 1px rgba(255,255,255,.9)" }}
          >
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-1 ring-black/40" />
          </div>
        )}
      </div>
      </div>
      <div className="flex items-center gap-2 text-[12px]">
        <span className="text-tenue">Zoom</span>
        {[1, 2, 3, 4, 5].map((z) => (
          <button key={z} onClick={() => setZoom(z)} className={`h-7 rounded-full px-3 ${zoom === z ? "bg-tinta text-white" : "bg-black/[0.05]"}`}>{z}×</button>
        ))}
      </div>
      {zoom > 1 && <p className="-mt-1 text-[12px] text-tenue">Desliza con dos dedos para moverte por la foto.</p>}
      {modo !== "objeto" && (
        <label className="flex items-center gap-2 text-[12px]">
          <input type="checkbox" checked={desplazada} onChange={(e) => setDesplazada(e.target.checked)} className="accent-[var(--color-acento)]" />
          <span>Goma por encima del dedo <span className="text-tenue">(toca un poco por debajo del círculo para seguir donde lo dejaste)</span></span>
        </label>
      )}
      {modo === "objeto" && (
        <label className="flex items-center gap-3 text-[12px]">
          <span className="text-tenue">Tolerancia de color</span>
          <input type="range" min={10} max={120} value={tolerancia} onChange={(e) => setTolerancia(+e.target.value)} className="flex-1 accent-[var(--color-acento)]" />
        </label>
      )}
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

"use client";
/**
 * Pantalla principal: Comparador Look A vs Look B con visores sincronizados.
 *
 *  ┌──────────── barra: luz · vista · ángulos · sincronía · giro ────────────┐
 *  │  ┌── Look A ──┐   ┌── Look B ──┐   ┌── Armario (drawer) ──┐           │
 *  │  │  visor     │   │  visor     │   │  filtros por capa     │           │
 *  │  │  prendas   │   │  prendas   │   │  rejilla de prendas   │           │
 *  │  │  coherencia│   │  coherencia│   └───────────────────────┘           │
 *  └─────────────────── acciones rápidas ───────────────────────────────────┘
 */
import { useMemo, useRef, useState } from "react";
import { ANGULOS, type Angulo, type Capa, type Iluminacion } from "@/types/domain";
import { useComparador, type LadoLook } from "@/store/comparator";
import { prendaPorId, useArmario, usePrendasVisibles } from "@/store/armario";
import { AddGarmentSheet } from "@/components/wardrobe/AddGarmentSheet";
import { SubjectSheet } from "@/components/wardrobe/SubjectSheet";
import { LookViewer } from "@/components/viewer/LookViewer";
import { LUCES } from "@/components/viewer/lighting";
import { Boton, Card, Chip, Segmentado } from "@/components/ui/primitives";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { CoherenceCard } from "./CoherenceCard";
import { compartirComparativa } from "./share";
import { TryOnSheet } from "./TryOnSheet";

const NOMBRE_ANGULO: Record<Angulo, string> = { frente: "Frente", perfil_izq: "Perfil izq.", espalda: "Espalda", perfil_der: "Perfil der." };
const CAPAS: Array<{ capa: Capa; etiqueta: string }> = [
  { capa: "base", etiqueta: "Base" },
  { capa: "intermedia", etiqueta: "Intermedia" },
  { capa: "exterior", etiqueta: "Exterior" },
  { capa: "inferior", etiqueta: "Inferior" },
  { capa: "calzado", etiqueta: "Calzado" },
];

function Visor({ lado }: { lado: LadoLook }) {
  const items = useComparador((s) => s.looks[lado].items);
  const iluminacion = useComparador((s) => s.iluminacion);
  const camara = useComparador((s) => s.camara);
  const azimutB = useComparador((s) => s.azimutB);
  const setAzimut = useComparador((s) => s.setAzimut);
  const setZoom = useComparador((s) => s.setZoom);
  const azimut = lado === "B" && !camara.sincronizada ? azimutB : camara.azimut;
  return (
    <LookViewer
      items={items}
      iluminacion={iluminacion}
      azimut={azimut}
      onAzimut={(az) => setAzimut(az, lado)}
      zoom={camara.zoom}
      onZoom={setZoom}
      autoGiro={camara.autoGiro && (lado === "A" || !camara.sincronizada)}
    />
  );
}

/** Ajuste fino de tamaño y posición de una prenda; se guarda en la prenda y vale para A y B. */
function AjustePrenda({ id }: { id: string }) {
  const p = useArmario((s) => s.propias.find((x) => x.id === id));
  const ajustar = useArmario((s) => s.ajustarPrenda);
  if (!p) return <p className="text-[12px] text-tenue">Las prendas de ejemplo no se pueden ajustar.</p>;
  const a = p.ajusteBase ?? { escala: 1, dx: 0, dy: 0 };
  const fila = (etiqueta: string, valor: number, min: number, max: number, paso: number, f: (v: number) => void) => (
    <label className="block text-[12px]">
      <span className="text-tenue">{etiqueta}</span>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => f(+e.target.value)} className="block w-full accent-[var(--color-acento)]" />
    </label>
  );
  return (
    <div className="space-y-2 rounded-2xl bg-black/[0.03] p-3">
      <div className="flex items-center justify-between gap-2 text-[12px] font-medium">
        <span className="truncate">Ajustar {p.nombre}</span>
        <button className="text-acento" onClick={() => ajustar(id, { escala: 1, dx: 0, dy: 0 })}>Restablecer</button>
      </div>
      {fila("Tamaño", a.escala, 0.5, 1.8, 0.01, (v) => ajustar(id, { ...a, escala: v }))}
      {fila("Izq. / der.", a.dx, -0.3, 0.3, 0.005, (v) => ajustar(id, { ...a, dx: v }))}
      {fila("Arriba / abajo", a.dy, -0.3, 0.3, 0.005, (v) => ajustar(id, { ...a, dy: v }))}
    </div>
  );
}

function ColumnaLook({ lado, raiz }: { lado: LadoLook; raiz: React.RefObject<HTMLDivElement | null> }) {
  const look = useComparador((s) => s.looks[lado]);
  const activo = useComparador((s) => s.activo === lado);
  const asistente = useComparador((s) => s.asistenteVisible);
  const { setActivo, alternarVisible, quitarPrenda, alternarFavorito, alternarCapa } = useComparador.getState();
  const total = look.items.reduce((s, i) => s + (prendaPorId(i.prendaId)?.tienda?.precio ?? 0), 0);
  useArmario((s) => s.propias); // re-render al cambiar nombres o ajustes
  const [ajustando, setAjustando] = useState<string | null>(null);
  const [ia, setIa] = useState(false);

  return (
    <Card className={`flex min-w-0 flex-1 flex-col overflow-hidden transition ${activo ? "ring-2 ring-acento/60" : ""}`}>
      <div className="flex items-center justify-between px-4 pt-3" onClick={() => setActivo(lado)}>
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-tinta text-[11px] font-semibold text-white">{lado}</span>
          <span className="text-[13px] font-semibold sm:text-[14px]">{look.nombre}</span>
        </div>
        <button aria-label="Favorito" onClick={() => alternarFavorito(lado)} className="text-[18px]">
          {look.favorito ? "★" : "☆"}
        </button>
      </div>

      <div ref={raiz} className="relative mx-2 mt-2 aspect-[3/4] overflow-hidden rounded-2xl sm:mx-3" onClick={() => setActivo(lado)}>
        <Visor lado={lado} />
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <Boton variante="primario" className="w-full" onClick={() => setIa(true)}>✨ Probar con IA</Boton>
        <TryOnSheet lado={lado} abierto={ia} onCerrar={() => setIa(false)} />
        <div className="flex flex-wrap gap-1.5">
          {CAPAS.map(({ capa, etiqueta }) => {
            const deCapa = look.items.filter((i) => prendaPorId(i.prendaId)?.capa === capa);
            if (!deCapa.length) return null;
            return (
              <Chip key={capa} activo={deCapa.some((i) => i.visible)} onClick={() => alternarCapa(lado, capa)} title={`Mostrar/ocultar capa ${etiqueta}`}>
                {etiqueta}
              </Chip>
            );
          })}
        </div>
        <ul className="divide-y divide-linea">
          {look.items.map((i) => {
            const p = prendaPorId(i.prendaId);
            if (!p) return null;
            return (
              <li key={i.prendaId} className="flex items-center gap-1 py-2 sm:gap-3">
                <span className="h-4 w-4 shrink-0 rounded-full border border-black/10 sm:h-5 sm:w-5" style={{ background: p.colores[0]?.hex }} />
                <span className={`min-w-0 flex-1 truncate text-[12px] sm:text-[13px] ${i.visible ? "" : "text-tenue line-through"}`}>{p.nombre}</span>
                {p.origen !== "propia" && <span className="hidden rounded-full sm:inline bg-acento/10 px-2 py-0.5 text-[10px] text-acento">{p.origen === "tienda" ? "Tienda" : "Captura"}</span>}
                <button aria-label="Ajustar tamaño y posición" title="Ajustar" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full sm:h-7 sm:w-7 text-[13px] hover:bg-black/5 ${ajustando === i.prendaId ? "bg-acento/10 text-acento" : "text-tenue"}`} onClick={() => setAjustando(ajustando === i.prendaId ? null : i.prendaId)}>⤢</button>
                <button aria-label={i.visible ? "Ocultar" : "Mostrar"} title={i.visible ? "Ocultar" : "Mostrar"} className="grid h-6 w-6 shrink-0 place-items-center rounded-full sm:h-7 sm:w-7 text-[13px] text-tenue hover:bg-black/5" onClick={() => alternarVisible(lado, i.prendaId)}>{i.visible ? "◉" : "○"}</button>
                <button className="grid h-6 w-6 shrink-0 place-items-center rounded-full sm:h-7 sm:w-7 text-[12px] text-tenue hover:bg-black/5 hover:text-red-500" aria-label="Quitar" title="Quitar" onClick={() => quitarPrenda(lado, i.prendaId)}>✕</button>
              </li>
            );
          })}
        </ul>
        {ajustando && prendaPorId(ajustando) && <AjustePrenda id={ajustando} />}
        {look.items.length === 0 && <p className="py-2 text-[13px] text-tenue">Toca prendas del armario para añadirlas a este look.</p>}
        {total > 0 && <p className="text-[12px] text-tenue">Artículos de tienda en este look: {total.toFixed(0)} €</p>}
        {asistente && <CoherenceCard items={look.items} />}
      </div>
    </Card>
  );
}

function Armario() {
  const [filtro, setFiltro] = useState<Capa | "todas">("todas");
  const [alta, setAlta] = useState(false);
  const [foto, setFoto] = useState(false);
  const todas = usePrendasVisibles();
  const tieneFoto = useArmario((s) => !!s.sujeto);
  const activo = useComparador((s) => s.activo);
  const itemsActivo = useComparador((s) => s.looks[s.activo].items);
  const enActivo = useMemo(() => new Set(itemsActivo.map((i) => i.prendaId)), [itemsActivo]);
  const ponerPrenda = useComparador((s) => s.ponerPrenda);
  const prendas = todas.filter((p) => filtro === "todas" || p.capa === filtro);
  return (
    <Card className="order-first w-full shrink-0 p-4 lg:order-none lg:w-72">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold">Armario</h2>
        <span className="text-[12px] text-tenue">Añadir a Look {activo}</span>
      </div>
      <div className="mb-3 grid grid-cols-2 gap-2">
        <Boton variante="primario" onClick={() => setAlta(true)}>＋ Prenda</Boton>
        <Boton onClick={() => setFoto(true)}>{tieneFoto ? "Mi foto" : "＋ Mi foto"}</Boton>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <Chip activo={filtro === "todas"} onClick={() => setFiltro("todas")}>Todo</Chip>
        {CAPAS.map((c) => <Chip key={c.capa} activo={filtro === c.capa} onClick={() => setFiltro(c.capa)}>{c.etiqueta}</Chip>)}
      </div>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
        {prendas.map((p) => (
          <button
            key={p.id}
            onClick={() => ponerPrenda(activo, p.id)}
            className={`group w-24 shrink-0 rounded-2xl bg-fondo p-2 text-left transition hover:bg-black/[0.06] lg:w-auto ${enActivo.has(p.id) ? "ring-2 ring-acento" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.recorteKey} alt="" className="mx-auto h-20 object-contain transition group-hover:scale-105" />
            <span className="mt-1 block truncate text-[11px]">{p.nombre}</span>
          </button>
        ))}
      </div>
      {prendas.length === 0 && <p className="text-[12px] text-tenue">Aún no hay prendas aquí. Añade una con ＋ Prenda.</p>}
      <AddGarmentSheet abierto={alta} onCerrar={() => setAlta(false)} />
      <SubjectSheet abierto={foto} onCerrar={() => setFoto(false)} />
    </Card>
  );
}

export function ComparatorScreen() {
  const s = useComparador();
  const fotoPropia = useArmario((x) => !!x.sujeto);
  const raizA = useRef<HTMLDivElement>(null);
  const raizB = useRef<HTMLDivElement>(null);
  const [capaSwap, setCapaSwap] = useState<Capa>("exterior");

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 py-5">
      {/* Barra de control superior */}
      <div className="vidrio z-20 flex flex-wrap lg:sticky lg:top-3 items-center gap-2 rounded-2xl px-3 py-2 shadow-[var(--shadow-suave)]">
        <Segmentado<Iluminacion>
          valor={s.iluminacion}
          onCambio={s.setIluminacion}
          opciones={(Object.keys(LUCES) as Iluminacion[]).map((k) => ({ valor: k, etiqueta: LUCES[k].etiqueta }))}
        />
        <Segmentado
          valor={s.modoVista}
          onCambio={s.setModoVista}
          opciones={[{ valor: "lado_a_lado", etiqueta: "Lado a lado" }, { valor: "deslizador", etiqueta: "Antes/después" }]}
        />
        {!fotoPropia && <div className="flex gap-1">
          {ANGULOS.map((a) => (
            <Boton key={a} variante="suave" className="h-7 px-2.5 text-[12px]" onClick={() => s.irAAngulo(a)}>{NOMBRE_ANGULO[a]}</Boton>
          ))}
        </div>}
        <div className="ml-auto flex gap-1">
          {!fotoPropia && <Chip activo={s.camara.autoGiro} onClick={s.alternarAutoGiro}>↻ Giro</Chip>}
          <Chip activo={s.camara.sincronizada} onClick={s.alternarSincronia}>⛓ Sincronizar</Chip>
          <Chip activo={s.asistenteVisible} onClick={s.alternarAsistente}>Asistente</Chip>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        {s.modoVista === "lado_a_lado" ? (
          <div className="flex flex-1 flex-row gap-2 sm:gap-4">
            <ColumnaLook lado="A" raiz={raizA} />
            <ColumnaLook lado="B" raiz={raizB} />
          </div>
        ) : (
          <Card className="flex-1 p-3">
            <div className="mx-auto aspect-[3/4] max-h-[78vh]">
              <BeforeAfterSlider a={<Visor lado="A" />} b={<Visor lado="B" />} etiquetaA={s.looks.A.nombre} etiquetaB={s.looks.B.nombre} />
            </div>
          </Card>
        )}
        <Armario />
      </div>

      {/* Acciones rápidas */}
      <div className="vidrio z-20 flex flex-wrap lg:sticky lg:bottom-3 items-center justify-center gap-2 rounded-2xl px-3 py-2 shadow-[var(--shadow-suave)]">
        <Boton onClick={s.duplicarAenB}>Duplicar A → B</Boton>
        <div className="flex items-center gap-1">
          <select
            aria-label="Capa a intercambiar"
            value={capaSwap}
            onChange={(e) => setCapaSwap(e.target.value as Capa)}
            className="h-9 rounded-[var(--radius-control)] bg-black/[0.05] px-2 text-[13px]"
          >
            {CAPAS.map((c) => <option key={c.capa} value={c.capa}>{c.etiqueta}</option>)}
          </select>
          <Boton onClick={() => s.intercambiarCapa(capaSwap)}>Intercambiar ⇄</Boton>
        </div>
        <Boton onClick={s.intercambiarLooks}>A ⇄ B</Boton>
        <Boton
          variante="primario"
          onClick={() =>
            compartirComparativa({
              raizA: raizA.current,
              raizB: raizB.current,
              itemsA: s.looks.A.items,
              itemsB: s.looks.B.items,
              nombreA: s.looks.A.nombre,
              nombreB: s.looks.B.nombre,
            })
          }
        >
          Compartir captura
        </Boton>
      </div>
    </div>
  );
}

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
import { ARMARIO_DEMO, prendaPorId } from "@/lib/demo";
import { LookViewer } from "@/components/viewer/LookViewer";
import { LUCES } from "@/components/viewer/lighting";
import { Boton, Card, Chip, Segmentado } from "@/components/ui/primitives";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { CoherenceCard } from "./CoherenceCard";
import { compartirComparativa } from "./share";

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

function ColumnaLook({ lado, raiz }: { lado: LadoLook; raiz: React.RefObject<HTMLDivElement | null> }) {
  const look = useComparador((s) => s.looks[lado]);
  const activo = useComparador((s) => s.activo === lado);
  const asistente = useComparador((s) => s.asistenteVisible);
  const { setActivo, alternarVisible, quitarPrenda, alternarFavorito, alternarCapa } = useComparador.getState();
  const total = look.items.reduce((s, i) => s + (prendaPorId(i.prendaId)?.tienda?.precio ?? 0), 0);

  return (
    <Card className={`flex min-w-0 flex-1 flex-col overflow-hidden transition ${activo ? "ring-2 ring-acento/60" : ""}`}>
      <div className="flex items-center justify-between px-4 pt-3" onClick={() => setActivo(lado)}>
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-tinta text-[11px] font-semibold text-white">{lado}</span>
          <span className="text-[14px] font-semibold">{look.nombre}</span>
        </div>
        <button aria-label="Favorito" onClick={() => alternarFavorito(lado)} className="text-[18px]">
          {look.favorito ? "★" : "☆"}
        </button>
      </div>

      <div ref={raiz} className="relative mx-3 mt-2 aspect-[3/4] overflow-hidden rounded-2xl" onClick={() => setActivo(lado)}>
        <Visor lado={lado} />
      </div>

      <div className="space-y-3 p-4">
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
              <li key={i.prendaId} className="flex items-center gap-3 py-2">
                <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: p.colores[0]?.hex }} />
                <span className={`flex-1 truncate text-[13px] ${i.visible ? "" : "text-tenue line-through"}`}>{p.nombre}</span>
                {p.origen !== "propia" && <span className="rounded-full bg-acento/10 px-2 py-0.5 text-[10px] text-acento">{p.origen === "tienda" ? "Tienda" : "Captura"}</span>}
                <button className="text-[12px] text-tenue hover:text-tinta" onClick={() => alternarVisible(lado, i.prendaId)}>{i.visible ? "Ocultar" : "Mostrar"}</button>
                <button className="text-[12px] text-tenue hover:text-red-500" aria-label="Quitar" onClick={() => quitarPrenda(lado, i.prendaId)}>✕</button>
              </li>
            );
          })}
        </ul>
        {total > 0 && <p className="text-[12px] text-tenue">Artículos de tienda en este look: {total.toFixed(0)} €</p>}
        {asistente && <CoherenceCard items={look.items} />}
      </div>
    </Card>
  );
}

function Armario() {
  const [filtro, setFiltro] = useState<Capa | "todas">("todas");
  const activo = useComparador((s) => s.activo);
  const itemsActivo = useComparador((s) => s.looks[s.activo].items);
  const enActivo = useMemo(() => new Set(itemsActivo.map((i) => i.prendaId)), [itemsActivo]);
  const ponerPrenda = useComparador((s) => s.ponerPrenda);
  const prendas = ARMARIO_DEMO.filter((p) => filtro === "todas" || p.capa === filtro);
  return (
    <Card className="w-full shrink-0 p-4 lg:w-72">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold">Armario</h2>
        <span className="text-[12px] text-tenue">Añadir a Look {activo}</span>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <Chip activo={filtro === "todas"} onClick={() => setFiltro("todas")}>Todo</Chip>
        {CAPAS.map((c) => <Chip key={c.capa} activo={filtro === c.capa} onClick={() => setFiltro(c.capa)}>{c.etiqueta}</Chip>)}
      </div>
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
        {prendas.map((p) => (
          <button
            key={p.id}
            onClick={() => ponerPrenda(activo, p.id)}
            className={`group rounded-2xl bg-fondo p-2 text-left transition hover:bg-black/[0.06] ${enActivo.has(p.id) ? "ring-2 ring-acento" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.recorteKey} alt="" className="mx-auto h-20 object-contain transition group-hover:scale-105" />
            <span className="mt-1 block truncate text-[11px]">{p.nombre}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}

export function ComparatorScreen() {
  const s = useComparador();
  const raizA = useRef<HTMLDivElement>(null);
  const raizB = useRef<HTMLDivElement>(null);
  const [capaSwap, setCapaSwap] = useState<Capa>("exterior");

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 py-5">
      {/* Barra de control superior */}
      <div className="vidrio sticky top-3 z-20 flex flex-wrap items-center gap-2 rounded-2xl px-3 py-2 shadow-[var(--shadow-suave)]">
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
        <div className="flex gap-1">
          {ANGULOS.map((a) => (
            <Boton key={a} variante="suave" className="h-7 px-2.5 text-[12px]" onClick={() => s.irAAngulo(a)}>{NOMBRE_ANGULO[a]}</Boton>
          ))}
        </div>
        <div className="ml-auto flex gap-1">
          <Chip activo={s.camara.autoGiro} onClick={s.alternarAutoGiro}>↻ Giro</Chip>
          <Chip activo={s.camara.sincronizada} onClick={s.alternarSincronia}>⛓ Sincronizar</Chip>
          <Chip activo={s.asistenteVisible} onClick={s.alternarAsistente}>Asistente</Chip>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        {s.modoVista === "lado_a_lado" ? (
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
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
      <div className="vidrio sticky bottom-3 z-20 flex flex-wrap items-center justify-center gap-2 rounded-2xl px-3 py-2 shadow-[var(--shadow-suave)]">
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

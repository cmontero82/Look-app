"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Capa, OrigenPrenda } from "@/types/domain";
import { ARMARIO_DEMO } from "@/lib/demo";
import { Boton, Card, Chip } from "@/components/ui/primitives";
import { AddGarmentSheet } from "./AddGarmentSheet";
import { SubjectSheet } from "./SubjectSheet";

const CAPAS: Array<[Capa, string]> = [["base", "Base"], ["intermedia", "Intermedia"], ["exterior", "Exterior"], ["inferior", "Inferior"], ["calzado", "Calzado"]];

export function WardrobeScreen() {
  const [capa, setCapa] = useState<Capa | null>(null);
  const [origen, setOrigen] = useState<OrigenPrenda | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [alta, setAlta] = useState(false);
  const [gemelo, setGemelo] = useState(false);

  const colores = useMemo(() => [...new Set(ARMARIO_DEMO.map((p) => p.colores[0]?.nombre).filter(Boolean))] as string[], []);
  const prendas = ARMARIO_DEMO.filter(
    (p) => (!capa || p.capa === capa) && (!origen || p.origen === origen) && (!color || p.colores[0]?.nombre === color),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight">Armario</h1>
          <p className="text-[14px] text-tenue">{ARMARIO_DEMO.length} prendas · propias y de tienda en un mismo sitio</p>
        </div>
        <div className="flex gap-2">
          <Boton onClick={() => setGemelo(true)}>Mi gemelo</Boton>
          <Boton variante="primario" onClick={() => setAlta(true)}>＋ Añadir prenda</Boton>
        </div>
      </header>

      <div className="mb-5 flex flex-wrap gap-1.5">
        <Chip activo={!capa} onClick={() => setCapa(null)}>Todo</Chip>
        {CAPAS.map(([c, e]) => <Chip key={c} activo={capa === c} onClick={() => setCapa(capa === c ? null : c)}>{e}</Chip>)}
        <span className="mx-1 w-px bg-linea" />
        <Chip activo={origen === "propia"} onClick={() => setOrigen(origen === "propia" ? null : "propia")}>Propias</Chip>
        <Chip activo={origen === "tienda"} onClick={() => setOrigen(origen === "tienda" ? null : "tienda")}>Tienda</Chip>
        <Chip activo={origen === "captura"} onClick={() => setOrigen(origen === "captura" ? null : "captura")}>Capturas</Chip>
        <span className="mx-1 w-px bg-linea" />
        {colores.map((c) => <Chip key={c} activo={color === c} onClick={() => setColor(color === c ? null : c)}>{c}</Chip>)}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {prendas.map((p) => (
          <Card key={p.id} className="group overflow-hidden">
            <div className="grid aspect-square place-items-center bg-white p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.recorteKey} alt={p.nombre} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
            </div>
            <div className="flex items-center gap-2 border-t border-linea px-3 py-2.5">
              <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: p.colores[0]?.hex }} />
              <span className="flex-1 truncate text-[13px]">{p.nombre}</span>
              {p.tienda?.precio && <span className="text-[12px] text-tenue">{p.tienda.precio} €</span>}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link href="/comparar" className="rounded-full bg-tinta px-5 py-2.5 text-[14px] font-medium text-white">Comparar looks →</Link>
      </div>

      <AddGarmentSheet abierto={alta} onCerrar={() => setAlta(false)} />
      <SubjectSheet abierto={gemelo} onCerrar={() => setGemelo(false)} />
    </div>
  );
}

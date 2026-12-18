"use client";
/**
 * Gemelo digital: 1–3 fotos (frente obligatoria; perfil y espalda opcionales),
 * medidas aproximadas y control de privacidad (borrar originales).
 */
import { useState } from "react";
import { ANGULOS, type Angulo } from "@/types/domain";
import { comprimirImagen } from "@/lib/image/compress";
import { Boton, Sheet } from "@/components/ui/primitives";

const ETIQUETA: Record<Angulo, string> = { frente: "Frente", perfil_izq: "Perfil", espalda: "Espalda", perfil_der: "Perfil der." };
const PEDIDOS: Angulo[] = ["frente", "perfil_izq", "espalda"];

export function SubjectSheet({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const [fotos, setFotos] = useState<Partial<Record<Angulo, File>>>({});
  const [altura, setAltura] = useState(178);
  const [autoBorrar, setAutoBorrar] = useState(true);
  const [enviando, setEnviando] = useState(false);

  async function guardar() {
    setEnviando(true);
    const form = new FormData();
    form.set("alturaCm", String(altura));
    form.set("autoBorrarOriginales", String(autoBorrar));
    for (const a of ANGULOS) {
      const f = fotos[a];
      if (f) form.set(a, (await comprimirImagen(f, { ladoLargo: 2048 })).blob, `${a}.webp`);
    }
    await fetch("/api/perfiles", { method: "POST", body: form });
    setEnviando(false);
    onCerrar();
  }

  return (
    <Sheet abierto={abierto} onCerrar={onCerrar} titulo="Tu gemelo digital">
      <p className="mb-4 text-[13px] text-tenue">Cuerpo entero, de pie, luz uniforme y ropa ajustada. Con frente basta; perfil y espalda mejoran el giro 360°.</p>
      <div className="grid grid-cols-3 gap-2">
        {PEDIDOS.map((a) => (
          <label key={a} className="relative grid aspect-[3/5] cursor-pointer place-items-center overflow-hidden rounded-2xl border border-dashed border-black/15 bg-fondo text-[12px] text-tenue">
            {fotos[a] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={URL.createObjectURL(fotos[a]!)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <span>{ETIQUETA[a]}{a === "frente" ? " *" : ""}</span>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && setFotos((f) => ({ ...f, [a]: e.target.files![0] }))} />
          </label>
        ))}
      </div>
      <label className="mt-4 flex items-center justify-between text-[14px]">
        Altura aproximada
        <span className="flex items-center gap-2">
          <input type="number" min={130} max={220} value={altura} onChange={(e) => setAltura(+e.target.value)} className="h-9 w-20 rounded-lg border border-linea px-2 text-right" /> cm
        </span>
      </label>
      <label className="mt-3 flex items-center justify-between text-[14px]">
        Borrar fotos originales tras procesar
        <input type="checkbox" checked={autoBorrar} onChange={(e) => setAutoBorrar(e.target.checked)} className="h-5 w-5 accent-[var(--color-acento)]" />
      </label>
      <p className="mt-1 text-[12px] text-tenue">Se conservan solo el recorte y la máscara necesarios para probarte ropa. Puedes borrarlo todo cuando quieras.</p>
      <div className="mt-5 flex justify-end gap-2">
        <Boton onClick={onCerrar}>Cancelar</Boton>
        <Boton variante="primario" disabled={!fotos.frente || enviando} onClick={guardar}>{enviando ? "Procesando…" : "Crear gemelo"}</Boton>
      </div>
    </Sheet>
  );
}

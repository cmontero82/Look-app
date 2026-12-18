"use client";
/**
 * Estado del comparador Look A vs Look B.
 * Zustand: sin providers, selectores finos (cada visor solo se re-renderiza con lo suyo).
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Angulo, Capa, Iluminacion, ItemLook } from "@/types/domain";
import { AZIMUT } from "@/types/domain";
import { prendaPorId } from "@/store/armario";

export type LadoLook = "A" | "B";

export interface LookEditable {
  nombre: string;
  items: ItemLook[];
  favorito: boolean;
}

interface EstadoComparador {
  looks: Record<LadoLook, LookEditable>;
  activo: LadoLook;
  iluminacion: Iluminacion;
  modoVista: "lado_a_lado" | "deslizador";
  camara: { azimut: number; zoom: number; sincronizada: boolean; autoGiro: boolean };
  azimutB: number; // solo se usa si la cámara no está sincronizada
  asistenteVisible: boolean;

  setActivo: (l: LadoLook) => void;
  ponerPrenda: (l: LadoLook, prendaId: string) => void;
  quitarPrenda: (l: LadoLook, prendaId: string) => void;
  alternarVisible: (l: LadoLook, prendaId: string) => void;
  alternarCapa: (l: LadoLook, capa: Capa) => void;
  duplicarAenB: () => void;
  intercambiarCapa: (capa: Capa) => void;
  intercambiarLooks: () => void;
  setIluminacion: (i: Iluminacion) => void;
  setModoVista: (m: EstadoComparador["modoVista"]) => void;
  setAzimut: (az: number, lado?: LadoLook) => void;
  irAAngulo: (a: Angulo) => void;
  setZoom: (z: number) => void;
  alternarSincronia: () => void;
  alternarAutoGiro: () => void;
  alternarFavorito: (l: LadoLook) => void;
  alternarAsistente: () => void;
  /** Quita de los looks las prendas que ya no existen (ejemplos ocultos o borradas). */
  limpiarHuerfanas: () => void;
}

const capaDe = (id: string) => prendaPorId(id)?.capa;
const norm = (a: number) => ((a % 360) + 360) % 360;
const otro = (l: LadoLook): LadoLook => (l === "A" ? "B" : "A");

export const useComparador = create<EstadoComparador>()(
  persist(
  (set) => ({
  looks: {
    A: {
      nombre: "Look A",
      favorito: false,
      items: ["p2", "p5", "p9", "p11"].map((prendaId) => ({ prendaId, visible: true })),
    },
    B: {
      nombre: "Look B",
      favorito: false,
      items: ["p1", "p3", "p7", "p10"].map((prendaId) => ({ prendaId, visible: true })),
    },
  },
  activo: "A",
  iluminacion: "dia",
  modoVista: "lado_a_lado",
  camara: { azimut: 0, zoom: 1, sincronizada: true, autoGiro: false },
  azimutB: 0,
  asistenteVisible: true,

  setActivo: (activo) => set({ activo }),

  // Poner una prenda sustituye a la que ocupa su misma capa (salvo accesorios).
  ponerPrenda: (l, prendaId) =>
    set((s) => {
      const capa = capaDe(prendaId);
      const items = s.looks[l].items.filter((i) => i.prendaId !== prendaId && (capa === "accesorio" || capaDe(i.prendaId) !== capa));
      return { looks: { ...s.looks, [l]: { ...s.looks[l], items: [...items, { prendaId, visible: true }] } } };
    }),

  quitarPrenda: (l, prendaId) =>
    set((s) => ({
      looks: { ...s.looks, [l]: { ...s.looks[l], items: s.looks[l].items.filter((i) => i.prendaId !== prendaId) } },
    })),

  alternarVisible: (l, prendaId) =>
    set((s) => ({
      looks: {
        ...s.looks,
        [l]: { ...s.looks[l], items: s.looks[l].items.map((i) => (i.prendaId === prendaId ? { ...i, visible: !i.visible } : i)) },
      },
    })),

  alternarCapa: (l, capa) =>
    set((s) => {
      const deCapa = s.looks[l].items.filter((i) => capaDe(i.prendaId) === capa);
      const algunaVisible = deCapa.some((i) => i.visible);
      return {
        looks: {
          ...s.looks,
          [l]: {
            ...s.looks[l],
            items: s.looks[l].items.map((i) => (capaDe(i.prendaId) === capa ? { ...i, visible: !algunaVisible } : i)),
          },
        },
      };
    }),

  duplicarAenB: () =>
    set((s) => ({
      looks: { ...s.looks, B: { ...s.looks.A, nombre: `${s.looks.A.nombre} (copia)`, items: s.looks.A.items.map((i) => ({ ...i })) } },
      activo: "B",
    })),

  intercambiarCapa: (capa) =>
    set((s) => {
      const deA = s.looks.A.items.filter((i) => capaDe(i.prendaId) === capa);
      const deB = s.looks.B.items.filter((i) => capaDe(i.prendaId) === capa);
      const sinA = s.looks.A.items.filter((i) => capaDe(i.prendaId) !== capa);
      const sinB = s.looks.B.items.filter((i) => capaDe(i.prendaId) !== capa);
      return {
        looks: {
          A: { ...s.looks.A, items: [...sinA, ...deB] },
          B: { ...s.looks.B, items: [...sinB, ...deA] },
        },
      };
    }),

  intercambiarLooks: () => set((s) => ({ looks: { A: s.looks.B, B: s.looks.A } })),

  setIluminacion: (iluminacion) => set({ iluminacion }),
  setModoVista: (modoVista) => set({ modoVista }),

  setAzimut: (az, lado = "A") =>
    set((s) =>
      s.camara.sincronizada || lado === "A"
        ? { camara: { ...s.camara, azimut: norm(az) } }
        : { azimutB: norm(az) },
    ),

  irAAngulo: (a) => set((s) => ({ camara: { ...s.camara, azimut: AZIMUT[a], autoGiro: false }, azimutB: AZIMUT[a] })),
  setZoom: (zoom) => set((s) => ({ camara: { ...s.camara, zoom: Math.min(2.5, Math.max(0.8, zoom)) } })),
  alternarSincronia: () =>
    set((s) => ({ camara: { ...s.camara, sincronizada: !s.camara.sincronizada }, azimutB: s.camara.azimut })),
  alternarAutoGiro: () => set((s) => ({ camara: { ...s.camara, autoGiro: !s.camara.autoGiro } })),
  alternarFavorito: (l) => set((s) => ({ looks: { ...s.looks, [l]: { ...s.looks[l], favorito: !s.looks[l].favorito } } })),
  alternarAsistente: () => set((s) => ({ asistenteVisible: !s.asistenteVisible })),
  limpiarHuerfanas: () =>
    set((s) => {
      const limpiar = (l: LookEditable) => ({ ...l, items: l.items.filter((i) => prendaPorId(i.prendaId)) });
      const A = limpiar(s.looks.A), B = limpiar(s.looks.B);
      if (A.items.length === s.looks.A.items.length && B.items.length === s.looks.B.items.length) return s;
      return { looks: { A, B } };
    }),
}),
    // Se recuerdan los looks y la luz entre visitas (en este dispositivo).
    { name: "looks-comparador", skipHydration: true, partialize: (s) => ({ looks: s.looks, iluminacion: s.iluminacion, asistenteVisible: s.asistenteVisible }) },
  ),
);

export const ladoOpuesto = otro;

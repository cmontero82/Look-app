import type { Iluminacion } from "@/types/domain";

/**
 * Presets de iluminación. Se aplican igual en el visor 2D (filtros CSS) y en el
 * shader del visor multivista/3D (uniforms), para que A y B se vean idénticos.
 * Los valores aproximan la temperatura de color y la exposición de cada escena.
 */
export interface PresetLuz {
  etiqueta: string;
  /** Multiplicador RGB lineal (balance de blancos). */
  tinte: [number, number, number];
  exposicion: number;
  contraste: number;
  /** Dirección de la luz principal en pantalla (para el degradado de relleno). */
  direccion: [number, number];
  fondo: string;
  cssFilter: string;
}

export const LUCES: Record<Iluminacion, PresetLuz> = {
  dia: {
    etiqueta: "Luz de día",
    tinte: [1, 1, 1.02],
    exposicion: 1.0,
    contraste: 1.0,
    direccion: [-0.4, 0.8],
    fondo: "#f5f5f7",
    cssFilter: "none",
  },
  interior_calido: {
    etiqueta: "Interior cálido",
    tinte: [1.08, 0.97, 0.8],
    exposicion: 0.9,
    contraste: 0.96,
    direccion: [0.5, 0.6],
    fondo: "#f3ede4",
    cssFilter: "sepia(0.18) saturate(1.05) brightness(0.93)",
  },
  noche: {
    etiqueta: "Noche",
    tinte: [0.82, 0.88, 1.08],
    exposicion: 0.68,
    contraste: 1.12,
    direccion: [0.0, 1.0],
    fondo: "#1c1c1e",
    cssFilter: "brightness(0.72) contrast(1.12) saturate(0.85) hue-rotate(-6deg)",
  },
};

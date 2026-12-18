"use client";
/**
 * Fachada del visor de un look. Elige automáticamente el mejor modo:
 *   3d  → Avatar3DViewer (si hay avatar en caché y el dispositivo puede)
 *   mv  → MultiViewViewer (vistas por ángulo: VTON en Fase 2, pseudo-vistas en Fase 1)
 *   2d  → LayeredView2D (instantáneo, sin WebGL)
 * Muestra siempre algo en <100 ms (2D) y mejora cuando lo pesado está listo.
 */
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { ANGULOS, AZIMUT, type Iluminacion, type ItemLook } from "@/types/domain";
import { detectarNivelVisor, type NivelVisor } from "@/lib/capabilities";
import { KEYPOINTS_MANIQUI, SUJETO_ASPECTO, maniqui } from "@/lib/demo";
import { componerVista } from "./compose";
import { LayeredView2D } from "./LayeredView2D";
import type { VistaAngular } from "./MultiViewViewer";

const MultiViewViewer = dynamic(() => import("./MultiViewViewer"), { ssr: false });
const Avatar3DViewer = dynamic(() => import("./Avatar3DViewer"), { ssr: false });

const SUJETO = maniqui();

interface Props {
  items: ItemLook[];
  iluminacion: Iluminacion;
  azimut: number;
  onAzimut: (az: number) => void;
  zoom: number;
  onZoom: (z: number) => void;
  autoGiro: boolean;
  /** URL del avatar 3D en caché, si existe (Fase 3). */
  avatar3dUrl?: string | null;
  forzarNivel?: NivelVisor;
}

export function LookViewer(p: Props) {
  const [nivel, setNivel] = useState<NivelVisor>("2d");
  const [vistas, setVistas] = useState<VistaAngular[] | null>(null);

  useEffect(() => setNivel(p.forzarNivel ?? detectarNivelVisor()), [p.forzarNivel]);

  // Clave estable de la combinación visible (equivalente cliente del comboHash).
  const clave = useMemo(
    () => p.items.filter((i) => i.visible).map((i) => i.prendaId + (i.estilo ?? "")).sort().join(","),
    [p.items],
  );

  useEffect(() => {
    if (nivel === "2d") return;
    let vivo = true;
    Promise.all(
      ANGULOS.map(async (angulo) => ({
        azimut: AZIMUT[angulo],
        imagen: await componerVista({ sujetoSrc: SUJETO, sujetoAspecto: SUJETO_ASPECTO, keypoints: KEYPOINTS_MANIQUI, items: p.items, angulo }),
      })),
    ).then((v) => vivo && setVistas(v));
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, nivel]);

  if (nivel === "3d" && p.avatar3dUrl) {
    return <Avatar3DViewer url={p.avatar3dUrl} azimut={p.azimut} onAzimut={p.onAzimut} autoGiro={p.autoGiro} iluminacion={p.iluminacion} />;
  }
  if (nivel !== "2d" && vistas) {
    return (
      <MultiViewViewer
        vistas={vistas}
        aspecto={SUJETO_ASPECTO}
        azimut={p.azimut}
        onAzimut={p.onAzimut}
        zoom={p.zoom}
        onZoom={p.onZoom}
        autoGiro={p.autoGiro}
        iluminacion={p.iluminacion}
      />
    );
  }
  return <LayeredView2D sujetoSrc={SUJETO} sujetoAspecto={SUJETO_ASPECTO} keypoints={KEYPOINTS_MANIQUI} items={p.items} iluminacion={p.iluminacion} />;
}

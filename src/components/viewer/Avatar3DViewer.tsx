"use client";
/**
 * Visor 3D completo (Fase 3): avatar reconstruido (Gaussian splat o GLB texturizado)
 * con OrbitControls. El azimut se sincroniza con el store para que A y B giren juntos.
 * Se carga solo si el dispositivo es de nivel "3d" y existe un activo en caché;
 * si no, LookViewer usa MultiViewViewer.
 */
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls, Splat, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Iluminacion } from "@/types/domain";
import { LUCES } from "./lighting";

interface Props {
  url: string; // .splat / .ksplat / .glb firmada y de corta duración
  azimut: number;
  onAzimut: (az: number) => void;
  autoGiro: boolean;
  iluminacion: Iluminacion;
}

const ENTORNO: Record<Iluminacion, "park" | "apartment" | "night"> = {
  dia: "park",
  interior_calido: "apartment",
  noche: "night",
};

function Modelo({ url }: { url: string }) {
  if (url.endsWith(".glb") || url.endsWith(".gltf")) {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
  }
  return <Splat src={url} position={[0, 0.9, 0]} />;
}

function Sincronia({ azimut, onAzimut, controls }: { azimut: number; onAzimut: (a: number) => void; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { invalidate } = useThree();
  const interno = useRef(false);
  // store → cámara (cuando el otro visor o un acceso directo cambian el ángulo)
  useEffect(() => {
    const c = controls.current;
    if (!c || interno.current) { interno.current = false; return; }
    c.setAzimuthalAngle((-azimut * Math.PI) / 180);
    c.update();
    invalidate();
  }, [azimut, controls, invalidate]);
  // cámara → store
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const f = () => {
      interno.current = true;
      onAzimut((-c.getAzimuthalAngle() * 180) / Math.PI);
    };
    c.addEventListener("change", f);
    return () => c.removeEventListener("change", f);
  }, [controls, onAzimut]);
  return null;
}

export default function Avatar3DViewer({ url, azimut, onAzimut, autoGiro, iluminacion }: Props) {
  const controls = useRef<OrbitControlsImpl | null>(null);
  return (
    <div className="h-full w-full" style={{ background: LUCES[iluminacion].fondo }}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 1.1, 3], fov: 35 }} gl={{ preserveDrawingBuffer: true }}>
        <Suspense fallback={null}>
          <Modelo url={url} />
          <Environment preset={ENTORNO[iluminacion]} />
          <ContactShadows position={[0, 0, 0]} opacity={0.35} blur={2.5} scale={4} />
        </Suspense>
        <OrbitControls
          ref={controls}
          target={[0, 0.95, 0]}
          enablePan={false}
          minDistance={1.4}
          maxDistance={4.5}
          minPolarAngle={Math.PI * 0.3}
          maxPolarAngle={Math.PI * 0.6}
          autoRotate={autoGiro}
          autoRotateSpeed={1.2}
          enableDamping
        />
        <Sincronia azimut={azimut} onAzimut={onAzimut} controls={controls} />
      </Canvas>
    </div>
  );
}

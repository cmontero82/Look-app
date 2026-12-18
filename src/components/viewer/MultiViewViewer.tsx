"use client";
/**
 * Visor multiángulo "360°" sobre imágenes (Fase 1–2).
 *
 * En lugar de una malla con ropa simulada (que falla con prendas sueltas), se
 * muestran N vistas reales/generadas del look (4 en Fase 1, 8–16 en Fase 2) en un
 * plano que siempre mira a cámara. Al girar se funden las dos vistas más cercanas
 * con un shader, con un ligero "squash" horizontal que imita el escorzo.
 * La iluminación se aplica en el mismo shader (tinte, exposición, contraste,
 * relleno direccional), así A y B se comparan bajo la misma luz.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Iluminacion } from "@/types/domain";
import { LUCES } from "./lighting";

export interface VistaAngular {
  azimut: number; // grados, 0 = frente
  imagen: HTMLCanvasElement | HTMLImageElement;
}

interface Props {
  vistas: VistaAngular[];
  aspecto: number; // ancho/alto de las vistas
  azimut: number;
  onAzimut: (az: number) => void;
  zoom: number;
  onZoom: (z: number) => void;
  autoGiro: boolean;
  iluminacion: Iluminacion;
}

const vert = /* glsl */ `
  varying vec2 vUv;
  uniform float uSquash;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.x *= uSquash;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const frag = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uA;
  uniform sampler2D uB;
  uniform float uMix;
  uniform vec3 uTinte;
  uniform float uExpo;
  uniform float uContraste;
  uniform vec2 uDir;
  void main() {
    vec4 a = texture2D(uA, vUv);
    vec4 b = texture2D(uB, vUv);
    vec4 c = mix(a, b, uMix);
    if (c.a < 0.01) discard;
    vec3 col = c.rgb;
    // relleno direccional suave (luz principal) + oclusión hacia los bordes inferiores
    float rel = 0.92 + 0.12 * dot(normalize(vec2(vUv.x - 0.5, vUv.y - 0.5)), uDir);
    col *= uTinte * uExpo * rel;
    col = (col - 0.5) * uContraste + 0.5;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    #include <colorspace_fragment>
  }
`;

function Billboard({ vistas, aspecto, azimut, iluminacion, autoGiro, onAzimut }: Pick<Props, "vistas" | "aspecto" | "azimut" | "iluminacion" | "autoGiro" | "onAzimut">) {
  const texturas = useMemo(
    () =>
      vistas
        .slice()
        .sort((a, b) => a.azimut - b.azimut)
        .map((v) => {
          const t = v.imagen instanceof HTMLCanvasElement ? new THREE.CanvasTexture(v.imagen) : new THREE.Texture(v.imagen);
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 4;
          t.needsUpdate = true;
          return { az: v.azimut, t };
        }),
    [vistas],
  );
  useEffect(() => () => texturas.forEach((x) => x.t.dispose()), [texturas]);

  const uniforms = useMemo(
    () => ({
      uA: { value: null as THREE.Texture | null },
      uB: { value: null as THREE.Texture | null },
      uMix: { value: 0 },
      uSquash: { value: 1 },
      uTinte: { value: new THREE.Vector3(1, 1, 1) },
      uExpo: { value: 1 },
      uContraste: { value: 1 },
      uDir: { value: new THREE.Vector2(0, 1) },
    }),
    [],
  );

  // R3F copia el objeto `uniforms` al material: se actualizan los del material vía ref.
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const azRef = useRef(azimut);
  azRef.current = azimut;

  useFrame((_, dt) => {
    if (autoGiro) onAzimut(azRef.current + dt * 24); // 24°/s: giro suave
    const n = texturas.length;
    const u = matRef.current?.uniforms as typeof uniforms | undefined;
    if (n === 0 || !u) return;
    const az = ((azRef.current % 360) + 360) % 360;
    // localizar vistas vecinas (circular)
    let i = n - 1;
    for (let k = 0; k < n; k++) if (texturas[k]!.az <= az) i = k;
    const a = texturas[i]!, b = texturas[(i + 1) % n]!;
    const span = ((b.az - a.az + 360) % 360) || 360;
    const t = ((az - a.az + 360) % 360) / span;
    const s = t * t * (3 - 2 * t); // smoothstep: menos tiempo en el fundido "fantasma"
    u.uA.value = a.t;
    u.uB.value = b.t;
    u.uMix.value = s;
    // escorzo: el plano "adelgaza" a mitad del tránsito entre vistas
    u.uSquash.value = 1 - 0.08 * Math.sin(Math.PI * t);
    const luz = LUCES[iluminacion];
    u.uTinte.value.set(...luz.tinte);
    u.uExpo.value = luz.exposicion;
    u.uContraste.value = luz.contraste;
    u.uDir.value.set(...luz.direccion);
  });

  return (
    <mesh>
      <planeGeometry args={[aspecto * 2, 2]} />
      <shaderMaterial ref={matRef} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
  );
}

function CamaraZoom({ zoom }: { zoom: number }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 2.6 / zoom, 0.15);
  });
  return null;
}

export default function MultiViewViewer(props: Props) {
  const arrastre = useRef<{ x: number; az: number } | null>(null);
  const pinza = useRef<{ d: number; z: number } | null>(null);
  const punteros = useRef(new Map<number, { x: number; y: number }>());
  const luz = LUCES[props.iluminacion];

  return (
    <div
      className="relative h-full w-full touch-none select-none"
      style={{ background: luz.fondo }}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (punteros.current.size === 1) arrastre.current = { x: e.clientX, az: props.azimut };
        if (punteros.current.size === 2) {
          const [p1, p2] = [...punteros.current.values()];
          pinza.current = { d: Math.hypot(p1!.x - p2!.x, p1!.y - p2!.y), z: props.zoom };
          arrastre.current = null;
        }
      }}
      onPointerMove={(e) => {
        if (!punteros.current.has(e.pointerId)) return;
        punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinza.current && punteros.current.size === 2) {
          const [p1, p2] = [...punteros.current.values()];
          props.onZoom(pinza.current.z * (Math.hypot(p1!.x - p2!.x, p1!.y - p2!.y) / pinza.current.d));
        } else if (arrastre.current) {
          // 0.5°/px: un barrido de pantalla ≈ media vuelta
          props.onAzimut(arrastre.current.az - (e.clientX - arrastre.current.x) * 0.5);
        }
      }}
      onPointerUp={(e) => {
        punteros.current.delete(e.pointerId);
        if (punteros.current.size < 2) pinza.current = null;
        if (punteros.current.size === 0) arrastre.current = null;
      }}
      onWheel={(e) => props.onZoom(props.zoom * (e.deltaY > 0 ? 0.92 : 1.08))}
    >
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 2.6], fov: 45 }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
        <CamaraZoom zoom={props.zoom} />
        <Billboard
          vistas={props.vistas}
          aspecto={props.aspecto}
          azimut={props.azimut}
          iluminacion={props.iluminacion}
          autoGiro={props.autoGiro}
          onAzimut={props.onAzimut}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-[4%] left-1/2 h-4 w-1/4 -translate-x-1/2 rounded-full bg-black/10 blur-md" />
    </div>
  );
}

/**
 * Contratos del pipeline. Cada etapa es un proveedor intercambiable:
 * se puede empezar con APIs gestionadas y migrar a modelos propios (GPU)
 * sin tocar la app. Todas las imágenes viajan como Buffer RGBA o PNG/WebP.
 */
import type { Angulo, Categoria, ColorEtiqueta, EtapaPipeline, Iluminacion } from "@/types/domain";

export interface ImagenRGBA {
  data: Buffer; // RGBA 8 bits
  ancho: number;
  alto: number;
}

export interface Caja { x: number; y: number; w: number; h: number } // normalizada 0..1

/** Segmentación de persona: recorte + máscara de protección (cara, manos, pelo) + parsing. */
export interface SegmentadorPersona {
  segmentar(img: ImagenRGBA): Promise<{
    recorte: ImagenRGBA;
    mascaraProteccion: ImagenRGBA;
    parsing: ImagenRGBA | null;
    keypoints: Array<[number, number, number]>;
  }>;
}

/** Detección y recorte de prenda en fotos propias y capturas de tienda. */
export interface DetectorPrenda {
  /** Detección con vocabulario abierto ("shirt", "blazer", "sneakers"…). Devuelve cajas candidatas. */
  detectar(img: ImagenRGBA): Promise<Array<{ caja: Caja; etiqueta: string; confianza: number }>>;
  /** Máscara fina (SAM-like) dentro de una caja + matting de bordes. */
  segmentar(img: ImagenRGBA, caja: Caja): Promise<ImagenRGBA>;
}

export interface ClasificadorPrenda {
  clasificar(recorte: ImagenRGBA, pista?: string): Promise<{
    categoria: Categoria;
    patron: "liso" | "rayas" | "cuadros" | "estampado" | "textura";
    /** ¿Es foto con modelo humano (tienda) o prenda plana / colgada? */
    vista: "plana" | "colgada" | "con_modelo";
    confianza: number;
  }>;
}

export interface MotorVTON {
  /** Prueba virtual de un ángulo. Debe respetar la máscara de protección del sujeto. */
  probar(entrada: {
    sujeto: ImagenRGBA;
    mascaraProteccion: ImagenRGBA;
    parsing: ImagenRGBA | null;
    prendas: Array<{ recorte: ImagenRGBA; categoria: Categoria; capa: string; estilo?: string }>;
    angulo: Angulo;
    semilla: number;
  }): Promise<ImagenRGBA>;
  costeEur: number;
  version: string;
}

export interface MotorMultivista {
  /** Genera la vista de un ángulo sin foto real a partir de las vistas disponibles. */
  generar(entrada: { vistas: Partial<Record<Angulo, ImagenRGBA>>; objetivo: Angulo; azimut: number }): Promise<ImagenRGBA>;
  costeEur: number;
}

export interface MotorAvatar3D {
  /** Reconstrucción feed-forward (p. ej. Gaussian splats sobre SMPL-X) a partir de 1–N vistas. */
  reconstruir(vistas: Partial<Record<Angulo, ImagenRGBA>>): Promise<{ formato: "splat" | "glb"; datos: Buffer }>;
  costeEur: number;
}

export interface Proveedores {
  persona: SegmentadorPersona;
  prenda: DetectorPrenda;
  clasificador: ClasificadorPrenda;
  vton: MotorVTON;
  multivista: MotorMultivista;
  avatar3d: MotorAvatar3D;
}

export type Progreso = (etapa: EtapaPipeline, fraccion: number) => void;

export interface ResultadoPrenda {
  categoria: Categoria;
  patron: string;
  colores: ColorEtiqueta[];
  recortePng: Buffer;
  mascaraPng: Buffer;
  anclajes: Record<string, [number, number]>;
}

export interface PeticionRender {
  usuarioId: string;
  perfilId: string;
  comboHash: string;
  prendaIds: string[];
  iluminacion: Iluminacion;
  tipo: "vton" | "multivista" | "avatar_3d";
  angulos: Angulo[];
}

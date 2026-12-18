/**
 * Modelo de dominio de LOOKs.
 * Estos tipos son la fuente de verdad compartida por frontend, API y pipeline.
 * El esquema de base de datos (src/server/db/schema.ts) los refleja 1:1.
 */

export type ID = string;
export type ISODate = string;

/* ───────────────────────── Usuario ───────────────────────── */

export interface Usuario {
  id: ID;
  email: string;
  nombre: string;
  plan: "free" | "plus" | "pro";
  /** Consentimiento explícito para usar fotos en mejora de modelos (por defecto false). */
  consentimientoEntrenamiento: boolean;
  /** Borrar originales automáticamente tras procesar (privacidad por defecto). */
  autoBorrarOriginales: boolean;
  perfilActivoId: ID | null;
  creadoEn: ISODate;
}

/* ─────────────────────── PerfilCorporal ─────────────────────── */

export type Angulo = "frente" | "perfil_izq" | "espalda" | "perfil_der";
export const ANGULOS: readonly Angulo[] = ["frente", "perfil_izq", "espalda", "perfil_der"] as const;
/** Azimut de cámara (grados) asociado a cada ángulo canónico. */
export const AZIMUT: Record<Angulo, number> = {
  frente: 0,
  perfil_izq: 90,
  espalda: 180,
  perfil_der: 270,
};

export interface FotoSujeto {
  angulo: Angulo;
  /** Original comprimido en cliente. Se puede borrar sin perder el gemelo. */
  originalKey: string | null;
  /** Recorte RGBA limpio (fondo eliminado, bordes refinados). */
  recorteKey: string;
  /** Máscara de protección: cara, manos, pelo, barba. La IA no puede tocar estas zonas. */
  mascaraProteccionKey: string;
  /** Pose 2D (keypoints COCO-17 normalizados 0..1) para alinear prendas. */
  keypoints: Array<[number, number, number]>;
  /** Mapa DensePose / parsing humano (segmentos corporales) para VTON. */
  parsingKey: string | null;
  ancho: number;
  alto: number;
}

export interface MedidasAprox {
  alturaCm: number;
  pechoCm?: number;
  cinturaCm?: number;
  caderaCm?: number;
  hombrosCm?: number;
  entrepiernaCm?: number;
  /** Origen de las medidas: introducidas por el usuario o estimadas por modelo. */
  fuente: "usuario" | "estimada";
  confianza: number; // 0..1
}

export interface PerfilCorporal {
  id: ID;
  usuarioId: ID;
  alias: string; // "Yo, verano", "Yo con barba"
  fotos: FotoSujeto[];
  medidas: MedidasAprox;
  /** Tono de piel en Lab, medido en zonas de piel de la máscara (para corrección de luz). */
  tonoPielLab: [number, number, number];
  /** Parámetros SMPL-X estimados (forma + pose) para el 3D y el ajuste. */
  smplx: { betas: number[]; genero: "neutral" | "masculino" | "femenino" } | null;
  /** Avatar 3D en caché (Gaussian splat o GLB), si se ha generado. */
  avatar3dKey: string | null;
  estado: EstadoProceso;
  creadoEn: ISODate;
}

/* ───────────────────────── Prenda ───────────────────────── */

export type Capa = "base" | "intermedia" | "exterior" | "inferior" | "calzado" | "accesorio";
/** Orden de dibujo (de abajo arriba) en el modo 2D por capas. */
export const ORDEN_CAPA: Record<Capa, number> = {
  inferior: 10,
  base: 20,
  calzado: 25,
  intermedia: 30,
  exterior: 40,
  accesorio: 50,
};

export type Categoria =
  | "camiseta"
  | "camisa"
  | "polo"
  | "jersey"
  | "sudadera"
  | "americana"
  | "chaqueta"
  | "abrigo"
  | "chino"
  | "vaquero"
  | "pantalon_vestir"
  | "short"
  | "zapatilla"
  | "zapato_vestir"
  | "bota"
  | "mocasin"
  | "accesorio";

export const CAPA_POR_CATEGORIA: Record<Categoria, Capa> = {
  camiseta: "base",
  camisa: "base",
  polo: "base",
  jersey: "intermedia",
  sudadera: "intermedia",
  americana: "exterior",
  chaqueta: "exterior",
  abrigo: "exterior",
  chino: "inferior",
  vaquero: "inferior",
  pantalon_vestir: "inferior",
  short: "inferior",
  zapatilla: "calzado",
  zapato_vestir: "calzado",
  bota: "calzado",
  mocasin: "calzado",
  accesorio: "accesorio",
};

/** Formalidad 1 (muy casual) … 5 (muy formal). Base del asistente de coherencia. */
export const FORMALIDAD_BASE: Record<Categoria, number> = {
  camiseta: 1,
  sudadera: 1,
  short: 1,
  zapatilla: 1.5,
  polo: 2,
  vaquero: 2,
  bota: 2.5,
  jersey: 3,
  chino: 3,
  chaqueta: 2.5,
  camisa: 3.5,
  mocasin: 3.5,
  abrigo: 4,
  americana: 4,
  pantalon_vestir: 4.5,
  zapato_vestir: 5,
  accesorio: 3,
};

export interface ColorEtiqueta {
  hex: string;
  lab: [number, number, number];
  nombre: string; // "azul marino", "crudo"
  proporcion: number; // 0..1 de la superficie de la prenda
}

export type OrigenPrenda = "propia" | "tienda" | "captura";

export interface Prenda {
  id: ID;
  usuarioId: ID;
  nombre: string;
  categoria: Categoria;
  capa: Capa;
  origen: OrigenPrenda;
  /** Para artículos de tienda: URL de producto, marca y precio, si se conocen. */
  tienda?: { url?: string; marca?: string; precio?: number; moneda?: string };
  colores: ColorEtiqueta[];
  patron: "liso" | "rayas" | "cuadros" | "estampado" | "textura";
  formalidad: number; // 1..5, editable por el usuario
  /** Imagen original (foto o captura). Borrable. */
  originalKey: string | null;
  /** Vista de producto limpia: RGBA, fondo transparente, luz normalizada, 1024 px. */
  recorteKey: string;
  /** Máscara binaria de la prenda (para VTON y para el modo 2D). */
  mascaraKey: string;
  /** Anclajes para el modo 2D: dónde caen hombros/cintura/tobillos en el recorte. */
  anclajes: AnclajesPrenda;
  /** Vista trasera, si el usuario la subió o se generó. */
  traseraKey: string | null;
  favorita: boolean;
  estado: EstadoProceso;
  creadoEn: ISODate;
}

/** Puntos de anclaje normalizados (0..1) dentro del recorte de la prenda. */
export interface AnclajesPrenda {
  hombroIzq?: [number, number];
  hombroDer?: [number, number];
  cinturaIzq?: [number, number];
  cinturaDer?: [number, number];
  tobilloIzq?: [number, number];
  tobilloDer?: [number, number];
}

/* ───────────────────────── Look ───────────────────────── */

export type Iluminacion = "dia" | "interior_calido" | "noche";

export interface ItemLook {
  prendaId: ID;
  visible: boolean;
  /** Ajustes manuales del modo 2D (escala/desplazamiento finos). */
  ajuste?: { escala: number; dx: number; dy: number };
  /** Variante de estilismo: camisa por dentro/fuera, manga remangada… */
  estilo?: "por_dentro" | "por_fuera" | "abierta" | "cerrada" | "remangada";
}

export interface Look {
  id: ID;
  usuarioId: ID;
  perfilId: ID;
  nombre: string;
  items: ItemLook[];
  iluminacion: Iluminacion;
  ocasion?: "diario" | "trabajo" | "cita" | "evento" | "viaje";
  favorito: boolean;
  /** Hash determinista de la combinación (ver lib/hash.ts). Clave del caché de renders. */
  comboHash: string;
  creadoEn: ISODate;
  actualizadoEn: ISODate;
}

/* ─────────────────────── Comparativa ─────────────────────── */

export interface Comparativa {
  id: ID;
  usuarioId: ID;
  lookAId: ID;
  lookBId: ID;
  /** Estado de cámara sincronizado entre los dos visores. */
  camara: { azimut: number; elevacion: number; zoom: number; sincronizada: boolean };
  modoVista: "lado_a_lado" | "deslizador";
  ganador: "A" | "B" | null;
  notas?: string;
  /** Captura compartible generada (PNG compuesto A|B). */
  capturaKey: string | null;
  creadoEn: ISODate;
}

/* ─────────────────────── RenderVista ─────────────────────── */

export type TipoRender =
  | "capas_2d" // composición instantánea, sin IA
  | "vton" // prueba virtual realista de un ángulo
  | "multivista" // vista generada para un ángulo sin foto
  | "avatar_3d"; // splat/GLB texturizado

export type EstadoProceso = "pendiente" | "procesando" | "listo" | "error";

export interface RenderVista {
  id: ID;
  /** hash(perfil + prendas visibles ordenadas + estilo + iluminación + versión de modelo) */
  comboHash: string;
  perfilId: ID;
  tipo: TipoRender;
  angulo: Angulo | null; // null para avatar_3d
  iluminacion: Iluminacion;
  /** Versión del modelo/pipeline: cambiarla invalida el caché sin borrar nada. */
  versionPipeline: string;
  imagenKey: string | null;
  estado: EstadoProceso;
  etapa?: EtapaPipeline;
  progreso: number; // 0..1, para estados de carga por etapas
  costeEstimadoEur: number;
  error?: string;
  creadoEn: ISODate;
  ultimoAcceso: ISODate; // para expulsión LRU
}

export type EtapaPipeline =
  | "subiendo"
  | "segmentando"
  | "normalizando"
  | "clasificando"
  | "alineando"
  | "probando"
  | "refinando"
  | "generando_vistas"
  | "reconstruyendo_3d"
  | "listo";

/** Etiquetas de UI para cada etapa (estados de carga por etapas). */
export const ETIQUETA_ETAPA: Record<EtapaPipeline, string> = {
  subiendo: "Subiendo",
  segmentando: "Recortando",
  normalizando: "Ajustando luz",
  clasificando: "Reconociendo prenda",
  alineando: "Alineando con tu cuerpo",
  probando: "Probándote la prenda",
  refinando: "Refinando detalles",
  generando_vistas: "Generando ángulos",
  reconstruyendo_3d: "Preparando 360°",
  listo: "Listo",
};

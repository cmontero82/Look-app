/**
 * Esquema Postgres (Drizzle). Refleja src/types/domain.ts.
 * Las imágenes nunca se guardan en la BD: solo claves de objeto en un bucket privado.
 */
import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  real,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type {
  AnclajesPrenda,
  ColorEtiqueta,
  FotoSujeto,
  ItemLook,
  MedidasAprox,
} from "@/types/domain";

export const planEnum = pgEnum("plan", ["free", "plus", "pro"]);
export const estadoEnum = pgEnum("estado_proceso", ["pendiente", "procesando", "listo", "error"]);
export const capaEnum = pgEnum("capa", ["base", "intermedia", "exterior", "inferior", "calzado", "accesorio"]);
export const origenEnum = pgEnum("origen_prenda", ["propia", "tienda", "captura"]);
export const iluminacionEnum = pgEnum("iluminacion", ["dia", "interior_calido", "noche"]);
export const tipoRenderEnum = pgEnum("tipo_render", ["capas_2d", "vton", "multivista", "avatar_3d"]);
export const anguloEnum = pgEnum("angulo", ["frente", "perfil_izq", "espalda", "perfil_der"]);

const timestamps = {
  creadoEn: timestamp("creado_en", { withTimezone: true }).defaultNow().notNull(),
};

export const usuarios = pgTable("usuarios", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  nombre: text("nombre").notNull(),
  plan: planEnum("plan").default("free").notNull(),
  consentimientoEntrenamiento: boolean("consentimiento_entrenamiento").default(false).notNull(),
  autoBorrarOriginales: boolean("auto_borrar_originales").default(true).notNull(),
  perfilActivoId: text("perfil_activo_id"),
  ...timestamps,
});

export const perfilesCorporales = pgTable(
  "perfiles_corporales",
  {
    id: text("id").primaryKey(),
    usuarioId: text("usuario_id").notNull().references(() => usuarios.id, { onDelete: "cascade" }),
    alias: text("alias").notNull(),
    fotos: jsonb("fotos").$type<FotoSujeto[]>().notNull().default([]),
    medidas: jsonb("medidas").$type<MedidasAprox>().notNull(),
    tonoPielLab: jsonb("tono_piel_lab").$type<[number, number, number]>().notNull(),
    smplx: jsonb("smplx").$type<{ betas: number[]; genero: "neutral" | "masculino" | "femenino" } | null>(),
    avatar3dKey: text("avatar3d_key"),
    estado: estadoEnum("estado").default("pendiente").notNull(),
    ...timestamps,
  },
  (t) => [index("perfiles_usuario_idx").on(t.usuarioId)],
);

export const prendas = pgTable(
  "prendas",
  {
    id: text("id").primaryKey(),
    usuarioId: text("usuario_id").notNull().references(() => usuarios.id, { onDelete: "cascade" }),
    nombre: text("nombre").notNull(),
    categoria: text("categoria").notNull(),
    capa: capaEnum("capa").notNull(),
    origen: origenEnum("origen").notNull(),
    tienda: jsonb("tienda").$type<{ url?: string; marca?: string; precio?: number; moneda?: string }>(),
    colores: jsonb("colores").$type<ColorEtiqueta[]>().notNull().default([]),
    patron: text("patron").notNull().default("liso"),
    formalidad: real("formalidad").notNull(),
    originalKey: text("original_key"),
    recorteKey: text("recorte_key").notNull(),
    mascaraKey: text("mascara_key").notNull(),
    anclajes: jsonb("anclajes").$type<AnclajesPrenda>().notNull().default({}),
    traseraKey: text("trasera_key"),
    favorita: boolean("favorita").default(false).notNull(),
    estado: estadoEnum("estado").default("pendiente").notNull(),
    ...timestamps,
  },
  (t) => [index("prendas_usuario_capa_idx").on(t.usuarioId, t.capa)],
);

export const looks = pgTable(
  "looks",
  {
    id: text("id").primaryKey(),
    usuarioId: text("usuario_id").notNull().references(() => usuarios.id, { onDelete: "cascade" }),
    perfilId: text("perfil_id").notNull().references(() => perfilesCorporales.id, { onDelete: "cascade" }),
    nombre: text("nombre").notNull(),
    items: jsonb("items").$type<ItemLook[]>().notNull().default([]),
    iluminacion: iluminacionEnum("iluminacion").default("dia").notNull(),
    ocasion: text("ocasion"),
    favorito: boolean("favorito").default(false).notNull(),
    comboHash: text("combo_hash").notNull(),
    ...timestamps,
    actualizadoEn: timestamp("actualizado_en", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("looks_usuario_idx").on(t.usuarioId), index("looks_combo_idx").on(t.comboHash)],
);

export const comparativas = pgTable("comparativas", {
  id: text("id").primaryKey(),
  usuarioId: text("usuario_id").notNull().references(() => usuarios.id, { onDelete: "cascade" }),
  lookAId: text("look_a_id").notNull().references(() => looks.id, { onDelete: "cascade" }),
  lookBId: text("look_b_id").notNull().references(() => looks.id, { onDelete: "cascade" }),
  camara: jsonb("camara")
    .$type<{ azimut: number; elevacion: number; zoom: number; sincronizada: boolean }>()
    .notNull(),
  modoVista: text("modo_vista").notNull().default("lado_a_lado"),
  ganador: text("ganador"),
  notas: text("notas"),
  capturaKey: text("captura_key"),
  ...timestamps,
});

/**
 * Caché de renders. Clave única = (combo_hash, tipo, angulo, iluminacion, version_pipeline).
 * Dos looks idénticos de cualquier comparativa reutilizan la misma fila.
 */
export const renderVistas = pgTable(
  "render_vistas",
  {
    id: text("id").primaryKey(),
    comboHash: text("combo_hash").notNull(),
    perfilId: text("perfil_id").notNull().references(() => perfilesCorporales.id, { onDelete: "cascade" }),
    tipo: tipoRenderEnum("tipo").notNull(),
    angulo: anguloEnum("angulo"),
    iluminacion: iluminacionEnum("iluminacion").notNull(),
    versionPipeline: text("version_pipeline").notNull(),
    imagenKey: text("imagen_key"),
    estado: estadoEnum("estado").default("pendiente").notNull(),
    etapa: text("etapa"),
    progreso: real("progreso").default(0).notNull(),
    costeEstimadoEur: real("coste_estimado_eur").default(0).notNull(),
    intentos: integer("intentos").default(0).notNull(),
    error: text("error"),
    ...timestamps,
    ultimoAcceso: timestamp("ultimo_acceso", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("render_cache_key").on(t.comboHash, t.tipo, t.angulo, t.iluminacion, t.versionPipeline),
    index("render_lru_idx").on(t.ultimoAcceso),
  ],
);

/** Registro de gasto de inferencia por usuario y día, para cuotas y presupuesto. */
export const gastoInferencia = pgTable(
  "gasto_inferencia",
  {
    id: text("id").primaryKey(),
    usuarioId: text("usuario_id").notNull().references(() => usuarios.id, { onDelete: "cascade" }),
    dia: text("dia").notNull(), // YYYY-MM-DD
    renders: integer("renders").default(0).notNull(),
    costeEur: real("coste_eur").default(0).notNull(),
  },
  (t) => [uniqueIndex("gasto_usuario_dia").on(t.usuarioId, t.dia)],
);

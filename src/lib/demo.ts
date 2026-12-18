/**
 * Datos de demostración: un maniquí y un armario de prendas vectoriales.
 * Permiten ejecutar el comparador A/B y el visor multiángulo sin backend ni IA.
 * En producción estas imágenes son los recortes RGBA que produce el pipeline.
 */
import { CAPA_POR_CATEGORIA, FORMALIDAD_BASE, type Categoria, type ColorEtiqueta, type OrigenPrenda, type Prenda } from "../types/domain.ts";
import { hexARgb, nombrarColor, rgbALab } from "./color.ts";
import type { KeypointsSujeto } from "./layers.ts";

const svg = (vb: string, cuerpo: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${cuerpo}</svg>`)}`;

const sombra = (hex: string, f: number) => {
  const [r, g, b] = hexARgb(hex);
  return `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`;
};

/* ───────────── Sujeto (maniquí) ───────────── */

export const SUJETO_ASPECTO = 400 / 1000;

export function maniqui(piel = "#d9b38c", pelo = "#2b2118"): string {
  return svg(
    "0 0 400 1000",
    `<ellipse cx="200" cy="95" rx="46" ry="58" fill="${piel}"/>
     <path d="M154 90 Q160 30 200 32 Q242 30 248 90 Q240 60 200 58 Q162 60 154 90Z" fill="${pelo}"/>
     <rect x="182" y="145" width="36" height="42" rx="12" fill="${piel}"/>
     <path d="M112 190 Q200 168 288 190 L300 300 L268 330 L266 520 L134 520 L132 330 L100 300Z" fill="${piel}"/>
     <path d="M112 190 L84 560 L110 566 L140 300Z M288 190 L316 560 L290 566 L260 300Z" fill="${piel}"/>
     <path d="M136 515 L196 515 L192 935 L150 935Z M204 515 L264 515 L250 935 L208 935Z" fill="${piel}"/>
     <ellipse cx="170" cy="945" rx="30" ry="14" fill="${piel}"/><ellipse cx="230" cy="945" rx="30" ry="14" fill="${piel}"/>`,
  );
}

export const KEYPOINTS_MANIQUI: KeypointsSujeto = {
  hombroIzq: [0.275, 0.19],
  hombroDer: [0.725, 0.19],
  caderaIzq: [0.35, 0.52],
  caderaDer: [0.65, 0.52],
  tobilloIzq: [0.425, 0.93],
  tobilloDer: [0.575, 0.93],
  aspecto: SUJETO_ASPECTO,
};

/* ───────────── Prendas vectoriales ───────────── */

interface Forma { src: string; aspecto: number }

function superior(color: string, opts: { manga: "corta" | "larga"; alto: number; abierta?: boolean; cuello?: "redondo" | "camisa" | "capucha" }): Forma {
  const H = opts.alto;
  const osc = sombra(color, 0.82);
  const cuerpo =
    opts.manga === "corta"
      ? `M66 40 L120 28 Q150 50 180 28 L234 40 L290 100 L262 128 L234 106 L236 ${H} L64 ${H} L66 106 L38 128 L10 100Z`
      : `M66 40 L120 28 Q150 50 180 28 L234 40 L284 ${H - 24} L256 ${H - 14} L232 116 L236 ${H} L64 ${H} L68 116 L44 ${H - 14} L16 ${H - 24}Z`;
  let extra = "";
  if (opts.cuello === "camisa") extra += `<path d="M120 28 L150 70 L180 28 L170 22 L150 52 L130 22Z" fill="${osc}"/><line x1="150" y1="70" x2="150" y2="${H}" stroke="${osc}" stroke-width="2"/>`;
  if (opts.cuello === "capucha") extra += `<path d="M112 32 Q150 -6 188 32 Q150 58 112 32Z" fill="${osc}"/><rect x="104" y="${H * 0.55}" width="92" height="${H * 0.22}" rx="10" fill="none" stroke="${osc}" stroke-width="3"/>`;
  if (opts.abierta)
    extra += `<path d="M104 34 L150 ${H * 0.58} L118 ${H * 0.36}Z M196 34 L150 ${H * 0.58} L182 ${H * 0.36}Z" fill="${osc}"/>
              <circle cx="150" cy="${H * 0.68}" r="5" fill="${osc}"/><circle cx="150" cy="${H * 0.8}" r="5" fill="${osc}"/>`;
  // Prenda abierta: hueco en V (evenodd) para que se vea la capa inferior.
  const hueco = opts.abierta ? ` M122 30 L150 ${H * 0.58} L178 30Z` : "";
  return { src: svg(`0 0 300 ${H}`, `<path d="${cuerpo}${hueco}" fill="${color}" fill-rule="evenodd"/>${extra}`), aspecto: 300 / H };
}

function inferior(color: string, opts: { pinzas?: boolean; costuras?: string } = {}): Forma {
  const osc = sombra(color, 0.8);
  return {
    src: svg(
      "0 0 200 440",
      `<path d="M30 10 L170 10 L178 436 L112 436 L100 120 L88 436 L22 436Z" fill="${color}"/>
       <rect x="30" y="10" width="140" height="16" fill="${osc}"/>
       ${opts.pinzas ? `<line x1="64" y1="26" x2="58" y2="430" stroke="${osc}" stroke-width="2"/><line x1="136" y1="26" x2="142" y2="430" stroke="${osc}" stroke-width="2"/>` : ""}
       ${opts.costuras ? `<path d="M40 30 Q60 70 84 40 M160 30 Q140 70 116 40" stroke="${opts.costuras}" stroke-width="2" fill="none"/>` : ""}`,
    ),
    aspecto: 200 / 440,
  };
}

function calzado(color: string, suela: string, tipo: "zapatilla" | "mocasin" | "bota"): Forma {
  const alto = tipo === "bota" ? 90 : 60;
  const pie = (x: number) =>
    tipo === "bota"
      ? `<path d="M${x + 22} 4 L${x + 62} 4 L${x + 66} 60 L${x + 98} 70 L${x + 98} 84 L${x + 6} 84 L${x + 10} 30Z" fill="${color}"/><rect x="${x + 6}" y="80" width="92" height="8" rx="3" fill="${suela}"/>`
      : `<path d="M${x + 8} 26 Q${x + 30} 10 ${x + 60} 18 Q${x + 96} 26 ${x + 100} 44 L${x + 100} 50 L${x + 4} 50Z" fill="${color}"/><rect x="${x + 2}" y="46" width="100" height="${tipo === "zapatilla" ? 10 : 5}" rx="4" fill="${suela}"/>`;
  return { src: svg(`0 0 220 ${alto}`, pie(0) + pie(114)), aspecto: 220 / alto };
}

/* ───────────── Armario de ejemplo ───────────── */

export interface PrendaDemo extends Prenda {
  forma: Forma;
}

const etiqueta = (hex: string): ColorEtiqueta => {
  const rgb = hexARgb(hex);
  return { hex, lab: rgbALab(rgb), nombre: nombrarColor(rgb), proporcion: 1 };
};

let n = 0;
function prenda(nombre: string, categoria: Categoria, hex: string, origen: OrigenPrenda, forma: Forma, tienda?: Prenda["tienda"]): PrendaDemo {
  n += 1;
  return {
    id: `p${n}`,
    usuarioId: "demo",
    nombre,
    categoria,
    capa: CAPA_POR_CATEGORIA[categoria],
    origen,
    tienda,
    colores: [etiqueta(hex)],
    patron: "liso",
    formalidad: FORMALIDAD_BASE[categoria],
    originalKey: null,
    recorteKey: forma.src,
    mascaraKey: forma.src,
    anclajes: {},
    traseraKey: null,
    favorita: false,
    estado: "listo",
    creadoEn: "2026-12-18T00:00:00Z",
    forma,
  };
}

export const ARMARIO_DEMO: PrendaDemo[] = [
  prenda("Camiseta blanca", "camiseta", "#f5f5f2", "propia", superior("#f5f5f2", { manga: "corta", alto: 340 })),
  prenda("Camisa Oxford celeste", "camisa", "#a9c8e8", "propia", superior("#a9c8e8", { manga: "larga", alto: 350, cuello: "camisa" })),
  prenda("Jersey merino marino", "jersey", "#1f2b47", "propia", superior("#1f2b47", { manga: "larga", alto: 340 })),
  prenda("Sudadera oliva", "sudadera", "#5d6238", "captura", superior("#5d6238", { manga: "larga", alto: 350, cuello: "capucha" })),
  prenda("Americana antracita", "americana", "#3a3d43", "tienda", superior("#3a3d43", { manga: "larga", alto: 400, abierta: true }), { marca: "Tienda ejemplo", precio: 189, moneda: "EUR" }),
  prenda("Chaqueta camel", "chaqueta", "#b5835a", "tienda", superior("#b5835a", { manga: "larga", alto: 380, abierta: true }), { marca: "Tienda ejemplo", precio: 129, moneda: "EUR" }),
  prenda("Chino beige", "chino", "#d4c09c", "propia", inferior("#d4c09c", { pinzas: false })),
  prenda("Vaquero denim", "vaquero", "#4a6a8f", "propia", inferior("#4a6a8f", { costuras: "#c99a2e" })),
  prenda("Pantalón de vestir gris", "pantalon_vestir", "#7d8086", "tienda", inferior("#7d8086", { pinzas: true }), { precio: 79, moneda: "EUR" }),
  prenda("Zapatillas blancas", "zapatilla", "#f4f4f1", "propia", calzado("#f4f4f1", "#dcdcd8", "zapatilla")),
  prenda("Mocasines marrones", "mocasin", "#6b4a2f", "tienda", calzado("#6b4a2f", "#2a1c12", "mocasin"), { precio: 110, moneda: "EUR" }),
  prenda("Botas chocolate", "bota", "#3f2a1d", "propia", calzado("#3f2a1d", "#1a120c", "bota")),
];

export const prendaPorId = (id: string) => ARMARIO_DEMO.find((p) => p.id === id);

/**
 * Proveedores de desarrollo: sin GPU ni claves. Permiten recorrer todo el flujo
 * (subida → etapas → armario → comparador) en local.
 * - Segmentación: elimina fondo claro/uniforme por distancia de color al borde.
 * - Clasificación: por proporción de la silueta.
 * - VTON/multivista/3D: devuelven la entrada (o un placeholder) con latencia simulada.
 */
import type { Categoria } from "@/types/domain";
import type { ImagenRGBA, Proveedores } from "../types";

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Quita fondo uniforme: color de fondo = mediana del borde; alfa suave por distancia. */
function quitarFondoUniforme(img: ImagenRGBA): ImagenRGBA {
  const { data, ancho, alto } = img;
  const muestras: number[][] = [];
  for (let x = 0; x < ancho; x += 3) muestras.push([...data.subarray(x * 4, x * 4 + 3)], [...data.subarray(((alto - 1) * ancho + x) * 4, ((alto - 1) * ancho + x) * 4 + 3)]);
  for (let y = 0; y < alto; y += 3) muestras.push([...data.subarray(y * ancho * 4, y * ancho * 4 + 3)], [...data.subarray((y * ancho + ancho - 1) * 4, (y * ancho + ancho - 1) * 4 + 3)]);
  const med = [0, 1, 2].map((c) => muestras.map((m) => m[c]!).sort((a, b) => a - b)[muestras.length >> 1]!);
  const out = Buffer.from(data);
  for (let i = 0; i < out.length; i += 4) {
    const d = Math.hypot(out[i]! - med[0]!, out[i + 1]! - med[1]!, out[i + 2]! - med[2]!);
    out[i + 3] = d < 18 ? 0 : d > 42 ? 255 : Math.round(((d - 18) / 24) * 255);
  }
  return { ...img, data: out };
}

export const proveedoresMock: Proveedores = {
  persona: {
    async segmentar(img) {
      await espera(300);
      const recorte = quitarFondoUniforme(img);
      return { recorte, mascaraProteccion: { ...img, data: Buffer.alloc(img.data.length) }, parsing: null, keypoints: [] };
    },
  },
  prenda: {
    async detectar() {
      await espera(150);
      return [{ caja: { x: 0, y: 0, w: 1, h: 1 }, etiqueta: "garment", confianza: 0.5 }];
    },
    async segmentar(img) {
      await espera(250);
      return quitarFondoUniforme(img);
    },
  },
  clasificador: {
    async clasificar(recorte) {
      await espera(120);
      // Heurística por proporción del bounding box opaco.
      let x0 = recorte.ancho, x1 = 0, y0 = recorte.alto, y1 = 0;
      for (let y = 0; y < recorte.alto; y += 2)
        for (let x = 0; x < recorte.ancho; x += 2)
          if (recorte.data[(y * recorte.ancho + x) * 4 + 3]! > 128) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const aspecto = (x1 - x0) / Math.max(1, y1 - y0);
      const categoria: Categoria = aspecto > 2.2 ? "zapatilla" : aspecto < 0.6 ? "chino" : "camiseta";
      return { categoria, patron: "liso", vista: "plana", confianza: 0.4 };
    },
  },
  vton: {
    async probar({ sujeto }) { await espera(1200); return sujeto; },
    costeEur: 0,
    version: "mock-0",
  },
  multivista: {
    async generar({ vistas }) { await espera(800); return vistas.frente ?? Object.values(vistas)[0]!; },
    costeEur: 0,
  },
  avatar3d: {
    async reconstruir() { await espera(2000); return { formato: "splat", datos: Buffer.alloc(0) }; },
    costeEur: 0,
  },
};

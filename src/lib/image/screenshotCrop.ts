/**
 * Detección rápida en cliente de la "zona de producto" en una captura de tienda.
 * Es la primera pasada barata (≈10 ms) que propone una caja mientras el servidor
 * ejecuta la detección real (detector de prendas con vocabulario abierto + SAM).
 *
 * Heurística: las fichas de producto muestran la prenda sobre fondo casi uniforme
 * (blanco/gris claro). Se calcula, por filas y columnas, la energía de borde
 * (gradiente) y se toma la mayor banda continua con energía alta, descartando
 * barras de navegación (arriba/abajo) y texto lateral (columnas con poca altura).
 */
export interface Caja { x: number; y: number; w: number; h: number }

export function proponerCajaProducto(
  rgba: Uint8ClampedArray,
  ancho: number,
  alto: number,
): Caja {
  const lum = new Float32Array(ancho * alto);
  for (let i = 0; i < ancho * alto; i++) {
    const o = i * 4;
    lum[i] = 0.2126 * rgba[o]! + 0.7152 * rgba[o + 1]! + 0.0722 * rgba[o + 2]!;
  }
  // Fondo estimado: mediana de los bordes de la imagen.
  const borde: number[] = [];
  for (let x = 0; x < ancho; x += 4) { borde.push(lum[x]!, lum[(alto - 1) * ancho + x]!); }
  for (let y = 0; y < alto; y += 4) { borde.push(lum[y * ancho]!, lum[y * ancho + ancho - 1]!); }
  borde.sort((a, b) => a - b);
  const fondo = borde[Math.floor(borde.length / 2)] ?? 255;

  const filas = new Float32Array(alto);
  const cols = new Float32Array(ancho);
  for (let y = 1; y < alto - 1; y++) {
    for (let x = 1; x < ancho - 1; x++) {
      const i = y * ancho + x;
      const g = Math.abs(lum[i + 1]! - lum[i - 1]!) + Math.abs(lum[i + ancho]! - lum[i - ancho]!);
      const distFondo = Math.abs(lum[i]! - fondo);
      // Píxel "de producto": lejos del fondo o con textura.
      const v = distFondo > 18 || g > 24 ? 1 : 0;
      filas[y]! += v;
      cols[x]! += v;
    }
  }
  const banda = (perfil: Float32Array, total: number, umbralFrac: number): [number, number] => {
    const umbral = total * umbralFrac;
    let mejor: [number, number] = [0, perfil.length - 1], largoMax = 0, ini = -1;
    for (let i = 0; i <= perfil.length; i++) {
      const activo = i < perfil.length && perfil[i]! > umbral;
      if (activo && ini < 0) ini = i;
      if (!activo && ini >= 0) {
        if (i - ini > largoMax) { largoMax = i - ini; mejor = [ini, i - 1]; }
        ini = -1;
      }
    }
    return mejor;
  };
  const [y0, y1] = banda(filas, ancho, 0.08);
  const [x0, x1] = banda(cols, alto, 0.08);
  const margen = 0.02;
  const x = Math.max(0, x0 / ancho - margen), y = Math.max(0, y0 / alto - margen);
  return {
    x,
    y,
    w: Math.min(1 - x, (x1 - x0) / ancho + 2 * margen),
    h: Math.min(1 - y, (y1 - y0) / alto + 2 * margen),
  };
}

# LOOKs · Vestidor virtual (código base)

Next.js 16 + React 19 + TypeScript + Tailwind 4 + React Three Fiber 9 + Zustand + Drizzle (Postgres) + sharp.

## Pruébalo

- **Demo online**: https://cmontero82.github.io/Look-app/comparar/ (se publica sola con cada cambio en `main` mediante GitHub Pages).
- La demo usa un maniquí y un armario de ejemplo: monta dos looks, gira con el ratón o el dedo, cambia la luz y compara con el deslizador antes/después.
- La demo online es solo el cliente: la subida de prendas y el gemelo digital necesitan el servidor (ver abajo).

## Arrancar en local

Requisitos: Node.js 22 o superior.

```bash
git clone https://github.com/cmontero82/Look-app.git
cd Look-app
npm install
npm run dev          # http://localhost:3000/comparar
npm test             # pruebas de hash, color, coherencia y colocación 2D
npm run typecheck
```

La demo funciona sin base de datos ni IA: usa un maniquí y un armario vectorial (`src/lib/demo.ts`)
y proveedores *mock* del pipeline (`src/server/pipeline/providers/mock.ts`).

Para generar la misma demo estática que GitHub Pages: `rm -rf src/app/api && STATIC_DEMO=1 npm run build` (sale en `out/`; no lo hagas sobre tu copia de trabajo).

## Mapa del código

```
src/
  app/
    comparar/            Comparador Look A vs B (pantalla principal)
    armario/             Armario híbrido + alta de prendas + gemelo digital
    api/prendas          POST imagen → trabajo de pipeline (202 + id)
    api/trabajos/[id]    SSE con las etapas (estados de carga por etapas)
    api/perfiles         POST fotos del gemelo; DELETE …/originales (privacidad)
    api/renders          POST combinación → caché o cola (VTON / multivista / 3D)
  components/
    comparator/          ComparatorScreen, BeforeAfterSlider, CoherenceCard, share
    viewer/              LookViewer (fachada) → LayeredView2D | MultiViewViewer | Avatar3DViewer
    wardrobe/            WardrobeScreen, AddGarmentSheet (foto/captura/enlace), SubjectSheet
    ui/                  Card, Boton, Segmentado, Chip, Sheet (modal flotante), Etapas
  lib/
    hash.ts              comboHash: clave de caché de renders
    color.ts             sRGB⇄Lab, nombres de color, k-means de colores dominantes
    coherence.ts         asistente de coherencia (color, formalidad, calzado)
    layers.ts            colocación 2D por keypoints + anclajes
    capabilities.ts      elige visor 3d / mv / 2d según el dispositivo
    image/compress.ts    compresión en cliente (quita EXIF/GPS)
    image/screenshotCrop.ts  propuesta de recorte instantánea en capturas de tienda
  server/
    db/schema.ts         Drizzle: usuarios, perfiles, prendas, looks, comparativas, render_vistas, gasto
    pipeline/            contratos, normalización, pipeline de prenda, orquestador de renders
    pipeline/providers   mock (dev) y http (worker GPU / API gestionada)
    jobs.ts storage.ts cost.ts
  store/comparator.ts    estado A/B (duplicar, intercambiar capa, sincronía de cámara…)
  types/domain.ts        modelo de dominio compartido
```

## Siguientes pasos

1. Conectar `DATABASE_URL` y ejecutar `npm run db:generate && npm run db:migrate`.
2. Sustituir `storage.ts` por S3/R2 privado con URLs firmadas.
3. Desplegar un worker GPU que implemente `/vton`, `/multiview`, `/avatar3d` (contrato en `providers/http.ts`).
4. Auth (Supabase Auth o Auth.js) y sustituir los `usuarioId = "demo"`.

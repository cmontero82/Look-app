import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalizarCombo, comboHash } from "../hash.ts";
import { coloresDominantes, hexARgb, nombrarColor } from "../color.ts";
import { evaluarLook } from "../coherence.ts";
import { colocarPrenda, zCapa } from "../layers.ts";
import { ARMARIO_DEMO, KEYPOINTS_MANIQUI, prendaPorId } from "../demo.ts";

test("el hash de combinación no depende del orden ni de prendas ocultas", async () => {
  const a = await comboHash({ perfilId: "u1", iluminacion: "dia", items: [{ prendaId: "p1", visible: true }, { prendaId: "p2", visible: true }] });
  const b = await comboHash({ perfilId: "u1", iluminacion: "dia", items: [{ prendaId: "p2", visible: true }, { prendaId: "p3", visible: false }, { prendaId: "p1", visible: true }] });
  assert.equal(a, b);
  assert.equal(a.length, 20);
  assert.notEqual(canonicalizarCombo({ perfilId: "u1", iluminacion: "dia", items: [{ prendaId: "p1", visible: true, estilo: "por_dentro" }] }),
    canonicalizarCombo({ perfilId: "u1", iluminacion: "dia", items: [{ prendaId: "p1", visible: true, estilo: "por_fuera" }] }));
});

test("nombra colores básicos de ropa", () => {
  assert.equal(nombrarColor(hexARgb("#1c2a48")), "azul marino");
  assert.equal(nombrarColor(hexARgb("#ffffff")), "blanco");
  assert.equal(nombrarColor(hexARgb("#b5835a")), "camel");
});

test("colores dominantes ignoran el fondo transparente", () => {
  const px = new Uint8ClampedArray(100 * 4);
  for (let i = 0; i < 100; i++) {
    const o = i * 4;
    if (i < 70) { px.set([28, 42, 72, 255], o); } else { px.set([255, 0, 0, 0], o); }
  }
  const c = coloresDominantes(px, 2);
  assert.equal(c[0]?.nombre, "azul marino");
  assert.equal(c.length, 1);
});

test("el asistente avisa de zapatillas con traje", () => {
  const ids = ["p2", "p5", "p9", "p10"]; // camisa, americana, pantalón vestir, zapatillas
  const r = evaluarLook(ids.map((id) => prendaPorId(id)!));
  assert.ok(r.observaciones.some((o) => o.eje === "calzado" && o.severidad === "aviso"));
  const ok = evaluarLook(["p2", "p5", "p9", "p11"].map((id) => prendaPorId(id)!));
  assert.ok(ok.calzado > r.calzado);
});

test("las prendas se colocan dentro del lienzo del sujeto", () => {
  for (const p of ARMARIO_DEMO) {
    const c = colocarPrenda(KEYPOINTS_MANIQUI, p.capa, p.forma.aspecto, p.anclajes);
    assert.ok(c.x > -0.15 && c.x + c.w < 1.15, `${p.nombre} x fuera de rango`);
    assert.ok(c.y > 0 && c.y + c.h < 1.1, `${p.nombre} y fuera de rango`);
  }
  assert.ok(zCapa("base", "por_dentro") < zCapa("inferior"));
  assert.ok(zCapa("exterior") > zCapa("intermedia"));
});

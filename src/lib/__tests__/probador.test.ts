import { test } from "node:test";
import assert from "node:assert/strict";
import { construirDatos, elegirEndpointPublico, type InfoApi } from "../ia/probador.ts";

const f = (esPrenda: boolean) => (esPrenda ? "PRENDA" : "PERSONA");

test("IDM-VTON: editor con la persona, prenda, descripción, auto-máscara sí y recorte no", () => {
  const info: InfoApi = { unnamed_endpoints: {}, named_endpoints: { "/tryon": { parameters: [
    { parameter_name: "dict", component: "Imageeditor" }, { parameter_name: "garm_img", component: "Image" },
    { parameter_name: "garment_des", component: "Textbox" }, { parameter_name: "is_checked", component: "Checkbox" },
    { parameter_name: "is_checked_crop", component: "Checkbox" }, { parameter_name: "denoise_steps", component: "Number", parameter_has_default: true, parameter_default: 30 },
    { parameter_name: "seed", component: "Number" } ] } } };
  const { ruta, ep } = elegirEndpointPublico(info);
  assert.equal(ruta, "/tryon");
  assert.deepEqual(construirDatos(ep, f, "Chaqueta", "exterior"), [{ background: "PERSONA", layers: [], composite: null }, "PRENDA", "Chaqueta", true, false, 30, 42]);
});

test("CatVTON: tipo de prenda inferior y solo resultado", () => {
  const ep = { parameters: [
    { parameter_name: "person_image", component: "Imageeditor" }, { parameter_name: "cloth_image", component: "Image" },
    { parameter_name: "cloth_type", component: "Radio", type: { enum: ["upper", "lower", "overall"] } },
    { parameter_name: "num_inference_steps", component: "Slider", parameter_has_default: true, parameter_default: 50 },
    { parameter_name: "guidance_scale", component: "Slider", parameter_has_default: true, parameter_default: 2.5 },
    { parameter_name: "seed", component: "Slider" },
    { parameter_name: "show_type", component: "Radio", type: { enum: ["result only", "input & result", "input & mask & result"] } } ] };
  assert.deepEqual(construirDatos(ep, f, "Vaquero", "inferior"), [{ background: "PERSONA", layers: [], composite: null }, "PRENDA", "lower", 50, 2.5, 42, "result only"]);
});

test("OOTDiffusion: elige process_dc y categoría Upper-body", () => {
  const info: InfoApi = { unnamed_endpoints: {}, named_endpoints: {
    "/process_hd": { parameters: [{ parameter_name: "vton_img", component: "Image" }, { parameter_name: "garm_img", component: "Image" }] },
    "/process_dc": { parameters: [
      { parameter_name: "vton_img", component: "Image" }, { parameter_name: "garm_img", component: "Image" },
      { parameter_name: "category", component: "Dropdown", type: { enum: ["Upper-body", "Lower-body", "Dress"] } },
      { parameter_name: "n_samples", component: "Slider" }, { parameter_name: "n_steps", component: "Slider", parameter_has_default: true, parameter_default: 20 },
      { parameter_name: "image_scale", component: "Slider", parameter_has_default: true, parameter_default: 2 }, { parameter_name: "seed", component: "Slider" } ] } } };
  const { ruta, ep } = elegirEndpointPublico(info);
  assert.equal(ruta, "/process_dc");
  assert.deepEqual(construirDatos(ep, f, "Camisa", "base"), ["PERSONA", "PRENDA", "Upper-body", 1, 20, 2, 42]);
});

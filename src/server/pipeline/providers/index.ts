import type { Proveedores } from "../types";
import { proveedoresMock } from "./mock";
import { avatar3dHttp, multivistaHttp, vtonHttp } from "./http";

/** Ensambla los proveedores según variables de entorno. */
export function proveedores(): Proveedores {
  const p: Proveedores = { ...proveedoresMock };
  const ep = process.env.VTON_ENDPOINT, key = process.env.VTON_API_KEY ?? "";
  if (ep && process.env.VTON_PROVIDER !== "mock") p.vton = vtonHttp(ep, key, process.env.VTON_VERSION ?? "vton-1", 0.03);
  if (ep && process.env.MULTIVIEW_PROVIDER !== "mock") p.multivista = multivistaHttp(ep, key, 0.02);
  if (ep && process.env.AVATAR3D_PROVIDER !== "mock") p.avatar3d = avatar3dHttp(ep, key, 0.08);
  return p;
}

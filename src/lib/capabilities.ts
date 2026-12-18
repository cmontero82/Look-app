/**
 * Detección de capacidades del dispositivo para elegir el modo de visor:
 *   "3d"   → splat/GLB completo (GPU decente, memoria suficiente)
 *   "mv"   → multivista: billboard con fundido entre ángulos (WebGL básico)
 *   "2d"   → capas 2D (sin WebGL, ahorro de datos o batería baja)
 */
export type NivelVisor = "3d" | "mv" | "2d";

export function detectarNivelVisor(): NivelVisor {
  if (typeof window === "undefined") return "2d";
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return "2d";
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return "mv";

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2") as WebGL2RenderingContext | null;
  if (!gl) return canvas.getContext("webgl") ? "mv" : "2d";

  const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const memoria = nav.deviceMemory ?? 4;
  const lenta = nav.connection?.effectiveType === "2g" || nav.connection?.effectiveType === "slow-2g";
  gl.getExtension("WEBGL_lose_context")?.loseContext();

  if (lenta) return "mv";
  return maxTex >= 4096 && memoria >= 4 ? "3d" : "mv";
}

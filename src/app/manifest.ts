import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = process.env.BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LOOKs · Vestidor virtual",
    short_name: "LOOKs",
    start_url: `${base}/comparar`,
    display: "standalone",
    background_color: "#f5f5f7",
    theme_color: "#f5f5f7",
    icons: [],
  };
}

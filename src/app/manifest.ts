import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "انجمن علمی مهندسی کامپیوتر دانشگاه تبریز",
    short_name: "CEA Tabriz",
    lang: "fa",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#26031f",
    theme_color: "#8f1470",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}

import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://devalexandredias.github.io/vialume").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "tratamentos/", "essencia/", "agendamento/", "contato/"].map((p, i) => ({
    url: `${SITE_URL}/${p}`,
    changeFrequency: "monthly",
    priority: i === 0 ? 1 : 0.8,
  }));
}

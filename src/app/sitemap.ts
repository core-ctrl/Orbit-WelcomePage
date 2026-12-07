import type { MetadataRoute } from "next";
import { LEGAL_DOCUMENTS } from "@content/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://theorbit.in";
  const staticRoutes = ["/", "/about", "/support", "/updates", "/blog", "/docs"];
  const legalRoutes = LEGAL_DOCUMENTS.map((doc) => `/legal/${doc.slug}`);

  return [...staticRoutes, ...legalRoutes].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}

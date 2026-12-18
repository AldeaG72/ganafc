import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Data ultimei modificări reale a fiecărei pagini; actualizați-o când se schimbă conținutul.
  const pages = [
    { path: "", priority: 1, updated: "2026-12-18" },
    { path: "/echipa", priority: 0.7, updated: "2026-12-18" },
    { path: "/servicii/contabilitate", priority: 0.9, updated: "2026-12-18" },
    { path: "/servicii/consultanta-fiscala", priority: 0.9, updated: "2026-12-18" },
    { path: "/servicii/resurse-umane", priority: 0.9, updated: "2026-12-18" },
    { path: "/servicii/salarizare", priority: 0.9, updated: "2026-12-18" },
    { path: "/solicita-oferta", priority: 0.9, updated: "2026-12-18" },
    { path: "/politica-confidentialitate", priority: 0.3, updated: "2026-12-18" },
    { path: "/termeni-si-conditii", priority: 0.3, updated: "2026-12-18" },
    { path: "/politica-cookies", priority: 0.2, updated: "2026-12-18" },
  ];
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: p.updated,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}

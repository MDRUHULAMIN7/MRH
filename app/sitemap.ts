import type { MetadataRoute } from "next";
import { projectShowcases } from "@/data/public-content";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/gallery",
    "/news-events",
    "/csr-achievements",
    "/certificates",
    "/blog",
    "/contact",
    "/quotation",
  ];
  const serviceRoutes = services.map((service) => `/services/${service.id}`);
  const projectRoutes = projectShowcases.map(
    (project) => `/projects/${project.slug}`,
  );
  return [...staticRoutes, ...serviceRoutes, ...projectRoutes].map(
    (route, index) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date("2026-08-30"),
      changeFrequency: index === 0 ? "weekly" : "monthly",
      priority:
        index === 0
          ? 1
          : route === "/quotation" || route === "/contact"
            ? 0.9
            : 0.75,
    }),
  );
}

import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { listPublishedContent } from "@/lib/public-content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    "/products",
    "/notices",
    "/contact",
    "/quotation",
  ];
  const serviceRoutes = services.map((service) => `/services/${service.id}`);
  const getAllSlugs = async (type: "project" | "blog" | "product") => {
    const firstPage = await listPublishedContent(type, { pageSize: 24 });
    const remaining = await Promise.all(Array.from({ length: Math.max(0, firstPage.pagination.totalPages - 1) }, (_, index) => listPublishedContent(type, { page: index + 2, pageSize: 24 })));
    const path = type === "product" ? "products" : type === "project" ? "projects" : "blog";
    return [...firstPage.items, ...remaining.flatMap((page) => page.items)].map((entry) => `/${path}/${entry.slug}`);
  };
  const [projectRoutes, blogRoutes, productRoutes] = await Promise.all([getAllSlugs("project"), getAllSlugs("blog"), getAllSlugs("product")]);
  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes, ...productRoutes].map(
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

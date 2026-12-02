import type { MetadataRoute } from "next";
import { projectShowcases } from "@/data/public-content";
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
  const [managedProjects, managedBlogs, managedProducts] = await Promise.all([
    listPublishedContent("project", { pageSize: 24 }),
    listPublishedContent("blog", { pageSize: 24 }),
    listPublishedContent("product", { pageSize: 24 }),
  ]);
  const projectRoutes = [...projectShowcases.map(
    (project) => `/projects/${project.slug}`,
  ), ...managedProjects.items.map((entry) => `/projects/${entry.slug}`)];
  const blogRoutes = managedBlogs.items.map((entry) => `/blog/${entry.slug}`);
  const productRoutes = managedProducts.items.map((entry) => `/products/${entry.slug}`);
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

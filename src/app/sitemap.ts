import type { MetadataRoute } from "next";
import { profile, projectSlugs } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/experience", ...projectSlugs.map((s) => `/work/${s}`)];
  return routes.map((path) => ({
    url: new URL(path, profile.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}

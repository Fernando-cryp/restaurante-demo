import type { MetadataRoute } from "next";
import { negocio } from "@/content/negocio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: negocio.siteUrl, changeFrequency: "weekly", priority: 1 }];
}

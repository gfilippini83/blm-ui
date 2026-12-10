import type { MetadataRoute } from "next";
import { nav } from "@/components/SiteHeader";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((item) => item.href)].map((path) => ({ url: `${site.url}${path}` }));
}

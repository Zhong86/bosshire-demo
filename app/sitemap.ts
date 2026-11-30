import type { MetadataRoute } from "next";
import { PASSPORTS } from "@/lib/passports";
import { DOMAIN, SECTORS, UPDATED } from "@/lib/site";

// Example / template passports (sample: true) are left out until they hold a real record.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects/",
    ...PASSPORTS.filter((p) => !p.sample).map((p) => `/projects/${p.id.toLowerCase()}/`),
    ...SECTORS.map((s) => `/sectors/${s.slug}/`),
    "/services/",
    "/credentials/",
    "/about/",
    "/contact/",
  ];
  return paths.map((p) => ({ url: `${DOMAIN}${p}`, lastModified: UPDATED }));
}

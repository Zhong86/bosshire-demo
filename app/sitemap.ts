import type { MetadataRoute } from "next";
import { getPassports } from "@/lib/passports";
import { DOMAIN, SECTORS, UPDATED } from "@/lib/site";

// Example / template passports (sample: true) are left out until they hold a real record.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const passports = await getPassports();
  const paths = [
    "/",
    "/credentials/",
    ...passports.filter((p) => !p.sample).map((p) => `/credentials/${p.id.toLowerCase()}/`),
    ...SECTORS.map((s) => `/sectors/${s.slug}/`),
    "/services/",
    "/about/",
    "/contact/",
  ];
  return paths.map((p) => ({ url: `${DOMAIN}${p}`, lastModified: UPDATED }));
}

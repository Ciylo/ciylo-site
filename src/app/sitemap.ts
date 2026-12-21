import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { work } from "@/data/work";
import { industryPages } from "@/data/industries";
import { solutions } from "@/data/solutions";
import { expertise } from "@/data/expertise";

/** Bump when site content changes meaningfully (used as <lastmod>). */
const lastModified = new Date("2026-12-22");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/hardware",
    "/services",
    "/work",
    "/reviews",
    "/solutions",
    "/expertise",
    "/industries",
    "/about",
    "/about/divisions",
    "/about/leadership",
    "/about/teams",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified })),
    ...work.map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified })),
    ...industryPages.map((i) => ({ url: `${site.url}/industries/${i.slug}`, lastModified })),
    ...solutions.map((s) => ({ url: `${site.url}/solutions/${s.slug}`, lastModified })),
    ...expertise.map((e) => ({ url: `${site.url}/expertise/${e.slug}`, lastModified })),
  ];
}

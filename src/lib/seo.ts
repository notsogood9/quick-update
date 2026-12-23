import type { Metadata } from "next";
import { business } from "./business";
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
if (!configuredUrl && process.env.NODE_ENV === "production") {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to your confirmed public website origin before running npm run build. See SETUP-AND-CHANGES.md.");
}
export const siteUrl = new URL(configuredUrl || "http://localhost:3000");
if (!["http:", "https:"].includes(siteUrl.protocol) || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an http(s) origin without a path, query, or credentials.");
}
export function absoluteUrl(path: string) { return new URL(path, siteUrl).toString(); }
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title, description, url: absoluteUrl(path), siteName: business.name, type: "website", locale: "en_IN", images: [{ url: absoluteUrl("/hero.png"), alt: business.name }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl("/hero.png")] },
  };
}
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }

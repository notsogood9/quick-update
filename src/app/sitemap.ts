import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { absoluteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/aboutus", "/services", "/contact", "/careers", "/blog", "/services/remanufactured-cartridge", "/services/refurbished-products", "/services/printer-it-equipment", "/services/printer-amc", "/support/faq", "/support/warranty", "/support/returns"];
  return [...routes.map(path => ({ url: absoluteUrl(path) })), ...blogPosts.map(post => ({ url: absoluteUrl(`/blog/${post.id}`), lastModified: post.modifiedDate }))];
}

import { blogPosts } from "@/lib/blog-posts";
import BlogList from "./BlogList";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Printer Repair, Toner & Ink Guides for Vadodara",
  "Compare toner prices, check printer repair charges and troubleshoot ink cartridges. Find advice on refilling, rentals and printer service in Vadodara.",
  "/blog"
);
export default function BlogPage() {
  const posts = blogPosts.map(post => ({ id: post.id, title: post.title, excerpt: post.excerpt, category: post.category, image: post.image, readTime: post.readTime, important: "important" in post && post.important }));
  return <BlogList posts={posts} />;
}

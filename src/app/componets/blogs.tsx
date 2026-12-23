import BlogCard from "../blog/BlogCard";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-posts";
export default function Blogs() {
  return <section className="py-10 sm:py-16 bg-gray-50 px-4"><div className="max-w-7xl mx-auto"><h2 className="text-3xl font-bold text-center mb-6 sm:mb-7">Printer advice for your office</h2><div className="grid gap-4 sm:gap-6 md:grid-cols-3">{blogPosts.slice(0, 3).map(post => <BlogCard key={post.id} post={post} homepage />)}</div><div className="text-center mt-5"><Link href="/blog" className="inline-block rounded-lg bg-green-700 text-white px-6 py-3">View all guides</Link></div></div></section>;
}

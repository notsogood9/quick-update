"use client";
import { useState } from "react";
import BlogCard, { type PostSummary } from "./BlogCard";
import styles from "./blog.module.css";
import Link from "next/link";
export default function BlogList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All");
  const filtered = posts.filter(post => (category === "All" || post.category === category) && `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return <div className={`${styles.listing} pt-24 sm:pt-28 pb-10 px-4 bg-gray-50 min-h-screen`}><div className="max-w-7xl mx-auto"><nav className="text-sm mb-5" aria-label="Breadcrumb"><Link href="/" className="underline">Home</Link> / <span aria-current="page">Guides</span></nav><h1 className="mb-3">Printer advice & office IT guides</h1><p className="text-gray-600 mb-5">Practical information to help your team maintain equipment and compare service options.</p>
    <label className="block font-semibold mb-2" htmlFor="blog-search">Search guides</label><input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} className="w-full max-w-xl bg-white border border-gray-300 rounded-lg px-4 py-3 mb-5" placeholder="Printer maintenance, rental, AMC…" />
    <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter guides by topic">{["All", ...new Set(posts.map(post => post.category))].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 ${category === item ? "bg-green-700 text-white" : "bg-white border border-gray-300"}`}>{item}</button>)}</div>
    <p role="status" className="text-sm text-gray-600 mb-4">{filtered.length} guides found</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(post => <BlogCard key={post.id} post={post} />)}</div>
    {filtered.length === 0 && <p className="py-8">Try another search or select All topics.</p>}
  </div></div>;
}

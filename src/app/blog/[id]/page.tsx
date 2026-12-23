import type { Metadata } from "next";
import Image from "next/image";
import styles from "../blog.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, findPost } from "@/lib/blog-posts";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import ShareButtons from "./ShareButtons";
export function generateStaticParams() { return blogPosts.map(post => ({ id: post.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; const post = findPost(id);
  if (!post) return { title: "Guide not found", robots: { index: false, follow: false } };
  const metadata = pageMetadata(post.title, post.excerpt, `/blog/${post.id}`);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.publishedDate, modifiedTime: post.modifiedDate, images: [{ url: absoluteUrl(post.image), alt: post.title }] }, twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [absoluteUrl(post.image)] } };
}
export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const post = findPost(id); if (!post) notFound();
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", headline: post.title, description: post.excerpt, image: absoluteUrl(post.image), datePublished: post.publishedDate, dateModified: post.modifiedDate, author: { "@type": "Organization", name: post.author, url: absoluteUrl("/aboutus") }, publisher: { "@id": absoluteUrl("/#business") }, mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${id}`) } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/blog") }, { "@type": "ListItem", position: 3, name: post.title, item: absoluteUrl(`/blog/${id}`) }] },
  ] };
  return <article className={`${styles.article} pt-24 sm:pt-28 pb-16 px-4`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} /><div className="max-w-[44rem] mx-auto"><nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-8"><Link href="/" className="underline">Home</Link> / <Link href="/blog" className="underline">Guides</Link> / <span aria-current="page">{post.category}</span></nav>
    {"important" in post && post.important && <span className="mb-3 inline-block rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-gray-950">Important Read</span>}
    <h1 className="mb-3">{post.title}</h1><p className="text-gray-600 mb-4">{post.excerpt}</p><p className="text-sm text-gray-500 mb-8">{post.author} · Updated <time dateTime={post.modifiedDate}>{post.modifiedDate}</time> · {post.readTime}</p>
    <div className="relative aspect-[2/1] sm:aspect-[5/2] mb-7 overflow-hidden rounded-xl"><Image src={post.image} alt={post.title} fill sizes="(max-width: 736px) calc(100vw - 32px), 704px" className="object-cover" /></div>
    <div className="space-y-7">{post.sections.map(section => (
      <section key={section.heading}>
        <h2>{section.heading}</h2>
        <p className="text-gray-700">{section.text}</p>
        {"steps" in section && <ol className="mt-3 list-decimal space-y-2 pl-6 text-gray-700">
          {section.steps.map(step => <li key={step}>{step}</li>)}
        </ol>}
        {"tips" in section && <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
          {section.tips.map(tip => <li key={tip}>{tip}</li>)}
        </ul>}
      </section>
    ))}</div>
    <aside className="bg-green-50 rounded-xl p-6 my-10"><h2 className="mb-3">Discuss your office requirements</h2><p className="text-gray-700 mb-4">Share your equipment model, location and requirements with our team.</p><div className="flex flex-wrap gap-5"><Link href={post.service} className="text-emerald-800 underline">Explore the related service</Link><Link href="/contact" className="text-emerald-800 underline">Send an enquiry</Link></div></aside>
    <nav aria-label="Related guides" className="mb-8">
      <h2 className="mb-3">Related printer guides</h2>
      <ul className="space-y-3">
        {post.related.map(relatedId => {
          const guide = findPost(relatedId);
          return guide && (
            <li key={guide.id}>
              <Link href={`/blog/${guide.id}`} className="text-emerald-800 underline">{guide.title}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
    <ShareButtons title={post.title} /><Link href="/blog" className="inline-block mt-6 text-emerald-800 underline">Back to all guides</Link>
  </div></article>;
}

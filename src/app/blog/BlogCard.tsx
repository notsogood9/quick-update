import Image from "next/image";
import Link from "next/link";

export type PostSummary = {
  important?: boolean;
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  readTime: string;
};

export default function BlogCard({ post, homepage = false }: { post: PostSummary; homepage?: boolean }) {
  const Heading = homepage ? "h3" : "h2";
  return (
    <article className="min-w-0">
      <Link
        href={`/blog/${post.id}`}
        aria-label={post.important ? `Important Read: ${post.title}` : post.title}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:border-emerald-500 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
      >
        <div className={homepage ? "relative h-36 sm:h-40" : "relative h-40"}>
          <Image
            src={post.image}
            alt=""
            fill
            sizes={homepage ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className="object-cover"
          />
          {post.important && <span className="absolute left-3 top-3 rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-gray-950 shadow">Important Read</span>}
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="mb-2 text-sm text-gray-500">{post.category} · {post.readTime}</p>
          <Heading className="mb-2 text-xl font-semibold group-hover:text-emerald-800">{post.title}</Heading>
          <p className="mb-3 text-gray-600">{post.excerpt}</p>
          <span className="mt-auto text-emerald-800 underline underline-offset-4">Read the guide</span>
        </div>
      </Link>
    </article>
  );
}

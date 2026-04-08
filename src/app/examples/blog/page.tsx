import Link from "next/link";

import { getBlogPosts } from "@/app/examples/_lib/example-data";

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <article
          key={post.slug}
          className="rounded-[1.5rem] border border-slate-200 bg-white p-5"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            <span>{post.category}</span>
            <span>{post.readTime}</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-slate-950">
            {post.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            {post.summary}
          </p>
          <Link
            href={`/examples/blog/${post.slug}`}
            className="mt-5 inline-flex text-sm font-semibold text-indigo-700 underline-offset-4 hover:underline"
          >
            Read post
          </Link>
        </article>
      ))}
    </div>
  );
}

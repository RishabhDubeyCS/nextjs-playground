import { notFound } from "next/navigation";

import { getBlogPost, getBlogPosts } from "@/app/examples/_lib/example-data";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  await wait(800);

  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
        <span>{post.category}</span>
        <span>{post.readTime}</span>
        <span>{post.slug}</span>
      </div>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950">
        {post.title}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
        {post.summary}
      </p>

      <div className="mt-8 space-y-5 text-base leading-8 text-slate-700">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

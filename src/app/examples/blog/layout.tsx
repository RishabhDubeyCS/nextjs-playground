import Link from "next/link";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(135deg,_#e0f2fe,_#eef2ff)] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-800">
          Nested layout
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          Blog example
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
          This section has its own layout, so both the blog index and each post
          detail page share the same shell.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/examples/blog" className="font-medium text-indigo-900 underline-offset-4 hover:underline">
            All posts
          </Link>
          <Link href="/examples/blog/next-16-routing" className="font-medium text-indigo-900 underline-offset-4 hover:underline">
            Featured route
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
}

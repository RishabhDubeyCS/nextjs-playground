import Link from "next/link";

const examples = [
  {
    href: "/examples/blog",
    title: "Nested blog routes",
    detail: "Shows app/examples/blog/layout.tsx and a dynamic [slug] segment.",
  },
  {
    href: "/examples/blog/next-16-routing",
    title: "Dynamic route detail page",
    detail: "Uses generateStaticParams and notFound() for missing posts.",
  },
  {
    href: "/examples/search?sort=desc",
    title: "Search params page",
    detail: "Reads searchParams on the server and updates them on the client.",
  },
  {
    href: "/examples/client",
    title: "Client component page",
    detail: "Interactive state lives inside a use client boundary.",
  },
  {
    href: "/examples/images",
    title: "Image page",
    detail: "Uses next/image with a local asset from public/.",
  },
  {
    href: "/api/examples",
    title: "Route handler endpoint",
    detail: "Returns JSON from app/api/examples/route.ts.",
  },
];

export default function ExamplesIndexPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-800">
          Overview
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
          App Router example collection
        </h1>
        <p className="text-base leading-7 text-slate-600">
          These routes are intentionally small and focused so you can inspect
          the code and see one App Router feature at a time.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {examples.map((example) => (
          <Link
            key={example.href}
            href={example.href}
            className="rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-sky-300 hover:bg-white"
          >
            <h2 className="text-lg font-semibold text-slate-950">{example.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {example.detail}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

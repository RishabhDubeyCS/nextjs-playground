const guideItems = [
  {
    route: "/",
    lesson: "Start at the homepage and see how the project introduces all examples.",
    files: ["src/app/page.tsx", "src/app/layout.tsx"],
  },
  {
    route: "/examples",
    lesson: "This teaches a shared nested layout for one section of the app.",
    files: ["src/app/examples/layout.tsx", "src/app/examples/page.tsx"],
  },
  {
    route: "/examples/blog",
    lesson: "This teaches nested routing and a section-specific layout.",
    files: ["src/app/examples/blog/layout.tsx", "src/app/examples/blog/page.tsx"],
  },
  {
    route: "/examples/blog/next-16-routing",
    lesson:
      "This teaches dynamic routes, params, generateStaticParams, loading UI, and notFound().",
    files: [
      "src/app/examples/blog/[slug]/page.tsx",
      "src/app/examples/blog/[slug]/loading.tsx",
      "src/app/examples/_lib/example-data.ts",
    ],
  },
  {
    route: "/examples/search?sort=asc",
    lesson:
      "This teaches server searchParams and client URL updates with the history API.",
    files: [
      "src/app/examples/search/page.tsx",
      "src/components/examples/sort-controls.tsx",
    ],
  },
  {
    route: "/examples/client",
    lesson:
      "This teaches how a Server Component page can import a Client Component for interaction.",
    files: [
      "src/app/examples/client/page.tsx",
      "src/components/examples/counter-card.tsx",
    ],
  },
  {
    route: "/examples/images",
    lesson: "This teaches local image optimization with next/image.",
    files: ["src/app/examples/images/page.tsx"],
  },
  {
    route: "/api/examples",
    lesson: "This teaches route handlers and JSON responses.",
    files: ["src/app/api/examples/route.ts"],
  },
];

export default function GuidePage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-800">
          Guide
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
          How to learn this project
        </h1>
        <p className="text-base leading-7 text-slate-600">
          Use this page as your study map. Open each route, then open the
          listed files and compare what the code does with what the browser
          shows.
        </p>
      </div>

      <div className="grid gap-4">
        {guideItems.map((item, index) => (
          <article
            key={item.route}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              Step {index + 1}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              {item.route}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.lesson}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.files.map((file) => (
                <span
                  key={file}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {file}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(135deg,_#fef3c7,_#ffffff)] p-6">
        <h2 className="text-xl font-semibold text-slate-950">Practice next</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">
          After these examples, add your own <code>error.tsx</code>, form page,
          or another API route to extend the project.
        </p>
      </div>
    </section>
  );
}

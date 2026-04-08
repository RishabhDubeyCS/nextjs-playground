import { SortControls } from "@/components/examples/sort-controls";

const products = [
  { name: "Starter landing page", level: "Beginner" },
  { name: "Streaming dashboard", level: "Advanced" },
  { name: "Route handler endpoint", level: "Intermediate" },
  { name: "Client island counter", level: "Beginner" },
];

type SearchPageProps = {
  searchParams: Promise<{ sort?: string }>;
};

export default async function SearchExamplePage({
  searchParams,
}: SearchPageProps) {
  const sort = (await searchParams).sort === "desc" ? "desc" : "asc";
  const sortedProducts = [...products].sort((a, b) =>
    sort === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name),
  );

  return (
    <section className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-800">
          Search params
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          URL-driven sorting
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The page reads <code>searchParams</code> on the server, while the
          buttons below update the URL on the client with{" "}
          <code>window.history.pushState</code>.
        </p>
      </div>

      <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Current sort</p>
            <p className="text-xl font-semibold text-slate-950">{sort}</p>
          </div>
          <SortControls />
        </div>
      </div>

      <div className="grid gap-3">
        {sortedProducts.map((product) => (
          <article
            key={product.name}
            className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 px-5 py-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-slate-950">
                {product.name}
              </h2>
              <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-900">
                {product.level}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

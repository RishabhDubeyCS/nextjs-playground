import { CounterCard } from "@/components/examples/counter-card";

const serverFacts = [
  "Pages are Server Components by default.",
  "Client interactivity only needs to be added where browser APIs or state are required.",
  "Keeping the client boundary small reduces shipped JavaScript.",
];

export default function ClientExamplePage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/80 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-700">
          Server component page
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          Server content with a client island
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          This page is rendered on the server, but it imports a client
          component for interactivity. That matches the recommended App Router
          pattern from the local docs.
        </p>
        <ul className="mt-6 space-y-3">
          {serverFacts.map((fact) => (
            <li
              key={fact}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700"
            >
              {fact}
            </li>
          ))}
        </ul>
      </div>

      <CounterCard />
    </section>
  );
}

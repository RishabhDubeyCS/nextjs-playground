import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Database,
  FileCode2,
  ImageIcon,
  LayoutDashboard,
  MousePointerClick,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const cards = [
  {
    href: "/examples/blog",
    title: "Nested + Dynamic Routes",
    description:
      "A blog example with nested layout, static params, loading UI, and notFound handling.",
    icon: FileCode2,
  },
  {
    href: "/examples/search?sort=asc",
    title: "Search Params",
    description:
      "Server-rendered filtering with a client control that updates the URL using history APIs.",
    icon: Search,
  },
  {
    href: "/examples/client",
    title: "Client Components",
    description:
      "Interactive counters and browser state layered on top of a server-rendered page.",
    icon: MousePointerClick,
  },
  {
    href: "/examples/images",
    title: "Image Optimization",
    description:
      "A local image example using next/image with stable layout and responsive sizing.",
    icon: ImageIcon,
  },
  {
    href: "/api/examples",
    title: "Route Handler",
    description:
      "A JSON endpoint under app/api demonstrating a simple GET handler.",
    icon: Database,
  },
  {
    href: "/examples",
    title: "Examples Index",
    description:
      "A shared layout page that links all examples together like a mini reference app.",
    icon: Boxes,
  },
  {
    href: "/examples/guide",
    title: "Learning Guide",
    description:
      "A step-by-step route that explains what each example teaches and which files to read.",
    icon: LayoutDashboard,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(209,250,229,0.9),_transparent_32%),linear-gradient(180deg,_#f7fee7_0%,_#ffffff_44%,_#ecfeff_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-10">
        <header className="rounded-[2rem] border border-black/10 bg-white/75 p-8 shadow-[0_24px_80px_-32px_rgba(20,83,45,0.4)] backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-900">
                <LayoutDashboard className="size-3.5" />
                Next.js 16 App Router Practice
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                A project filled with concrete Next.js examples.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
                This app demonstrates layouts, pages, dynamic routes, loading
                states, route handlers, images, search params, and client
                components in one place.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/examples">
                  Open examples
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/examples/blog/next-16-routing">Jump to dynamic route</Link>
              </Button>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map(({ href, title, description, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-[1.75rem] border border-slate-200 bg-white/80 p-6 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.5)] transition-transform duration-200 hover:-translate-y-1 hover:border-emerald-300"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 text-lime-200">
                <Icon className="size-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
                View example
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

import Link from "next/link";

const navItems = [
  { href: "/examples", label: "Overview" },
  { href: "/examples/guide", label: "Guide" },
  { href: "/examples/blog", label: "Blog" },
  { href: "/examples/search?sort=asc", label: "Search Params" },
  { href: "/examples/client", label: "Client" },
  { href: "/examples/images", label: "Images" },
  { href: "/api/examples", label: "API" },
];

export default function ExamplesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#e0f2fe_0%,_#f8fafc_38%,_#fefce8_100%)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-8 sm:px-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 shadow-[0_20px_60px_-34px_rgba(15,23,42,0.35)] backdrop-blur">
          <header className="border-b border-slate-200 px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <Link href="/" className="text-sm font-semibold tracking-[0.25em] text-sky-800 uppercase">
                  Next.js Examples
                </Link>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Shared layout for the examples section. Each page below is
                  powered by the App Router.
                </p>
              </div>
              <nav className="flex flex-wrap gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <div className="px-6 py-8 sm:px-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

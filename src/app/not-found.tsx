import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_55%,_#f0fdf4_100%)] px-6 py-12">
      <div className="w-full max-w-xl rounded-[2rem] border border-orange-200 bg-white/85 p-10 text-center shadow-[0_24px_70px_-38px_rgba(194,65,12,0.45)]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-700">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The route does not exist, or the example item you requested was not
          found.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/examples">Browse examples</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";

export default function ImagesExamplePage() {
  return (
    <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-800">
          next/image
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          Optimized local image
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          This example uses a local asset from <code>public/</code>. Next.js
          can optimize it and preserve layout stability with explicit sizing.
        </p>

        <div className="mt-6 grid gap-3 text-sm text-slate-700">
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            Uses <code>{`<Image />`}</code> instead of a plain <code>img</code>.
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            Sources the file from <code>/public/profile.png</code>.
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            Keeps width and height stable to avoid layout shift.
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,_#dcfce7,_#ecfeff)] p-4">
          <Image
            src="/profile.png"
            alt="Example profile artwork"
            width={720}
            height={480}
            className="h-auto w-full rounded-[1.25rem] object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

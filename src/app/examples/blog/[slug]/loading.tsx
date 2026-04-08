export default function Loading() {
  return (
    <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-white p-6">
      <div className="h-4 w-32 animate-pulse rounded-full bg-slate-200" />
      <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-slate-200" />
      <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
      <div className="h-4 w-11/12 animate-pulse rounded-full bg-slate-100" />
      <div className="h-4 w-10/12 animate-pulse rounded-full bg-slate-100" />
    </div>
  );
}

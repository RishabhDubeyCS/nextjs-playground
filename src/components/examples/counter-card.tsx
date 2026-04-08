"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function CounterCard() {
  const [count, setCount] = useState(0);
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());

  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-700">
        Client component
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-slate-950">
        Interactive counter
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        This component uses state and an effect, so it lives behind a{" "}
        <code>use client</code> boundary.
      </p>

      <div className="mt-6 flex items-end gap-6">
        <div>
          <p className="text-5xl font-semibold tracking-tight text-slate-950">
            {count}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Mounted at {mountedAt || "loading..."}
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setCount((value) => value - 1)} variant="outline">
            -1
          </Button>
          <Button onClick={() => setCount((value) => value + 1)}>+1</Button>
        </div>
      </div>
    </div>
  );
}

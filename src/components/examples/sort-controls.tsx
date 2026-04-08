"use client";

import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";

function updateSort(nextSort: string) {
  const params = new URLSearchParams(window.location.search);
  params.set("sort", nextSort);
  window.history.pushState(null, "", `?${params.toString()}`);
}

export function SortControls() {
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") ?? "asc";

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={currentSort === "asc" ? "default" : "outline"}
        onClick={() => updateSort("asc")}
      >
        Sort ascending
      </Button>
      <Button
        variant={currentSort === "desc" ? "default" : "outline"}
        onClick={() => updateSort("desc")}
      >
        Sort descending
      </Button>
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function SortSelect({ value }: { value: string }) {
  const router = useRouter();
  const params = useSearchParams();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">Trier par</span>
      <select
        value={value}
        className="min-h-[44px] rounded border border-line bg-bg px-3"
        onChange={(e) => {
          const next = new URLSearchParams(params.toString());
          if (e.target.value === "nouveautes") next.delete("tri");
          else next.set("tri", e.target.value);
          const qs = next.toString();
          router.replace(qs ? `/collection?${qs}` : "/collection", { scroll: false });
        }}
      >
        <option value="nouveautes">Nouveautés</option>
        <option value="prix-asc">Prix croissant</option>
        <option value="prix-desc">Prix décroissant</option>
      </select>
    </label>
  );
}

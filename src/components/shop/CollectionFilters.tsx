import Link from "next/link";
import { SortSelect } from "./SortSelect";
import { categories, colorSwatches, SIZES, type ProductFilters } from "@/data/catalog";

export function filtersToHref(f: ProductFilters) {
  const p = new URLSearchParams();
  if (f.categorie) p.set("categorie", f.categorie);
  if (f.taille) p.set("taille", f.taille);
  if (f.couleur) p.set("couleur", f.couleur);
  if (f.tri && f.tri !== "nouveautes") p.set("tri", f.tri);
  if (f.q) p.set("q", f.q);
  const qs = p.toString();
  return qs ? `/collection?${qs}` : "/collection";
}

const toggle = <K extends keyof ProductFilters>(f: ProductFilters, key: K, value: ProductFilters[K]): ProductFilters => ({
  ...f,
  [key]: f[key] === value ? undefined : value,
});

/** Filtres pilotés par l'URL : le retour depuis une fiche produit restaure la sélection. */
export function CollectionFilters({ filters, total }: { filters: ProductFilters; total: number }) {
  const active = Boolean(filters.categorie || filters.taille || filters.couleur || filters.q);
  const activeCount = [filters.categorie, filters.taille, filters.couleur].filter(Boolean).length;

  const body = (
    <div className="grid gap-5 lg:grid-cols-[auto_auto_auto] lg:gap-x-10">
      <fieldset>
        <legend className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Catégorie</legend>
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={filtersToHref(toggle(filters, "categorie", c.slug))}
                scroll={false}
                prefetch={false}
                className="chip"
                aria-current={filters.categorie === c.slug ? "true" : undefined}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Taille</legend>
        <ul className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <li key={s}>
              <Link
                href={filtersToHref(toggle(filters, "taille", s))}
                scroll={false}
                prefetch={false}
                className="chip"
                aria-current={filters.taille === s ? "true" : undefined}
              >
                {s}
              </Link>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Coloris</legend>
        <ul className="flex flex-wrap gap-2">
          {Object.values(colorSwatches).map((c) => (
            <li key={c.id}>
              <Link
                href={filtersToHref(toggle(filters, "couleur", c.id))}
                scroll={false}
                prefetch={false}
                className="chip !px-3"
                aria-current={filters.couleur === c.id ? "true" : undefined}
                title={c.name}
              >
                <span className="swatch" style={{ backgroundColor: c.hex }} />
                <span className="hidden sm:inline">{c.name}</span>
                <span className="sr-only sm:hidden">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );

  return (
    <div className="border-y border-line py-4">
      <details className="group/filters lg:hidden">
        <summary className="btn btn-secondary w-full cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden">
          <span>
            Filtres{activeCount ? ` (${activeCount})` : ""}
          </span>
          <span aria-hidden="true" className="text-lg leading-none transition-transform group-open/filters:rotate-45">
            +
          </span>
        </summary>
        <div className="pt-5">{body}</div>
      </details>
      <div className="hidden lg:block">{body}</div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" role="status" aria-live="polite">
          {total} article{total > 1 ? "s" : ""}
          {filters.q ? ` pour « ${filters.q} »` : ""}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {active ? (
            <Link href={filtersToHref({ tri: filters.tri })} scroll={false} className="text-sm underline underline-offset-4">
              Réinitialiser les filtres
            </Link>
          ) : null}
          <SortSelect value={filters.tri ?? "nouveautes"} />
        </div>
      </div>
    </div>
  );
}

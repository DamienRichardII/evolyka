import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { CollectionFilters, filtersToHref } from "@/components/shop/CollectionFilters";
import {
  filterProducts,
  getCategory,
  isCategorySlug,
  isColorId,
  isSize,
  type ProductFilters,
  type SortKey,
} from "@/data/catalog";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function parse(sp: SP): ProductFilters {
  const categorie = one(sp.categorie);
  const taille = one(sp.taille);
  const couleur = one(sp.couleur);
  const tri = one(sp.tri);
  const q = one(sp.q)?.trim().slice(0, 60);
  return {
    categorie: isCategorySlug(categorie) ? categorie : undefined,
    taille: isSize(taille) ? taille : undefined,
    couleur: isColorId(couleur) ? couleur : undefined,
    tri: tri === "prix-asc" || tri === "prix-desc" ? (tri as SortKey) : undefined,
    q: q || undefined,
  };
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const f = parse(await searchParams);
  const cat = f.categorie ? getCategory(f.categorie) : undefined;
  return { title: cat ? cat.label : "Collection" };
}

export default async function CollectionPage({ searchParams }: { searchParams: Promise<SP> }) {
  const filters = parse(await searchParams);
  const items = filterProducts(filters);
  const cat = filters.categorie ? getCategory(filters.categorie) : undefined;

  return (
    <div className="wrap pb-10 pt-8 lg:pt-10">
      <nav aria-label="Fil d’Ariane" className="mb-3 text-sm text-muted">
        <Link href="/" className="hover:text-fg">
          Accueil
        </Link>{" "}
        / <span className={cat ? "" : "text-fg"}>Collection</span>
        {cat ? <> / <span className="text-fg">{cat.label}</span></> : null}
      </nav>
      <h1 className="font-title text-brand-grad mb-6 text-[clamp(2.4rem,4.5vw,3.6rem)] leading-none">{cat ? cat.label : "Collection"}</h1>

      <Suspense fallback={null}>
        <CollectionFilters filters={filters} total={items.length} />
      </Suspense>

      {items.length === 0 ? (
        <div className="mx-auto mt-12 max-w-md py-10 text-center" role="status">
          <p className="font-title text-3xl">Aucun article ne correspond</p>
          <p className="mt-2 text-muted">Essayez de retirer un filtre ou de modifier votre recherche.</p>
          <Link href={filtersToHref({})} className="btn btn-primary mt-6">
            Réinitialiser les filtres
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-[clamp(10px,1.2vw,18px)]">
          {items.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

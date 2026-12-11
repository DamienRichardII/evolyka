"use client";

import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";
import { getProduct, type Product } from "@/data/catalog";

export function AccountFavorites() {
  const { favorites } = useShop();
  const items = favorites.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));

  return (
    <section aria-labelledby="favoris-title" className="mt-12">
      <h2 id="favoris-title" className="font-title text-[clamp(1.9rem,3vw,2.5rem)]">
        Mes favoris{items.length ? ` (${items.length})` : ""}
      </h2>
      {items.length === 0 ? (
        <div className="mt-5 rounded-md border border-line bg-surface p-8 text-center">
          <p className="font-title text-2xl">Aucun favori pour l’instant</p>
          <p className="mt-1 text-sm text-muted">Touchez le cœur d’un article pour le retrouver ici.</p>
          <Link href="/collection" className="btn btn-primary mt-5">
            Découvrir la collection
          </Link>
        </div>
      ) : (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

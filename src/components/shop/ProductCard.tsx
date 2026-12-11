"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CartIcon, HeartIcon } from "../icons";
import { useShop } from "./ShopProvider";
import { colorSwatches, formatPrice, type ColorId, type Product } from "@/data/catalog";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { isFavorite, toggleFavorite, openQuickAdd } = useShop();
  const [colorId, setColorId] = useState<ColorId>(product.colors[0]!.colorId);
  const current = product.colors.find((c) => c.colorId === colorId) ?? product.colors[0]!;
  const fav = isFavorite(product.slug);
  const href = `/produit/${product.slug}${product.colors.length > 1 ? `?couleur=${colorId}` : ""}`;

  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[15/16] overflow-hidden bg-surface-2">
        <Link href={href} className="absolute inset-0 block" aria-label={`Voir la fiche ${product.name}`} prefetch={false}>
          <Image
            key={current.images[0]}
            src={current.images[0]!}
            alt={`${product.name}, coloris ${colorSwatches[colorId].name}`}
            fill
            priority={priority}
            sizes="(min-width: 1360px) 310px, (min-width: 1024px) 24vw, 48vw"
            className="zoom-img object-cover object-[50%_22%]"
          />
        </Link>
        {product.badge ? <span className="badge pointer-events-none absolute left-3 top-3">{product.badge}</span> : null}
        <button
          type="button"
          className="heart icon-btn absolute right-1.5 top-1.5 text-[#14110f] hover:bg-black/10"
          data-active={fav}
          aria-pressed={fav}
          aria-label={fav ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          onClick={() => toggleFavorite(product.slug)}
        >
          <HeartIcon className="h-[21px] w-[21px]" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-3.5">
        <div className="-ml-1 flex flex-wrap items-center gap-0.5" role="group" aria-label={`Coloris de ${product.name}`}>
          {product.colors.map((c) => {
            const sw = colorSwatches[c.colorId];
            return (
              <button
                key={c.colorId}
                type="button"
                className="swatch-btn"
                aria-pressed={c.colorId === colorId}
                aria-label={`Coloris ${sw.name}`}
                title={sw.name}
                onClick={() => setColorId(c.colorId)}
              >
                <span className="swatch" style={{ backgroundColor: sw.hex }} />
              </button>
            );
          })}
        </div>
        <div className="flex items-end justify-between gap-2">
          <Link href={href} className="min-w-0" prefetch={false}>
            <h3 className="truncate text-[0.95rem] font-medium leading-snug">{product.name}</h3>
            <p className="mt-0.5 text-[0.95rem] tabular-nums">{formatPrice(product.price)}</p>
          </Link>
          <button
            type="button"
            className="round-cart shrink-0"
            aria-label={`Ajouter ${product.name} au panier : choisir une taille`}
            aria-haspopup="dialog"
            onClick={() => openQuickAdd({ slug: product.slug, colorId })}
          >
            <CartIcon className="h-[20px] w-[20px]" />
          </button>
        </div>
      </div>
    </article>
  );
}

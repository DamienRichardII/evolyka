"use client";

import Image from "next/image";
import Link from "next/link";
import { Modal } from "../Modal";
import { CloseIcon } from "../icons";
import { useShop } from "./ShopProvider";
import { colorSwatches, formatPrice, getProduct, productImage } from "@/data/catalog";

/** Sélecteur de taille ouvert depuis le bouton panier d'une carte. */
export function QuickAddDialog() {
  const { quickAdd, closeQuickAdd, addToCart } = useShop();
  const product = quickAdd ? getProduct(quickAdd.slug) : undefined;
  const colorId = quickAdd?.colorId;
  const color = product?.colors.find((c) => c.colorId === colorId);

  return (
    <Modal open={!!(product && color)} onClose={closeQuickAdd} variant="center" label="Choisir une taille">
      {product && color && colorId ? (
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="relative h-24 w-[77px] shrink-0 overflow-hidden rounded bg-surface-2">
              <Image src={productImage(product, colorId)} alt="" fill sizes="80px" className="object-cover object-[50%_22%]" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-title text-2xl leading-tight">{product.name}</h2>
              <p className="mt-1 text-sm text-muted">
                {colorSwatches[colorId].name} · {formatPrice(product.price)}
              </p>
              <Link href={`/produit/${product.slug}?couleur=${colorId}`} className="mt-2 inline-block text-sm underline underline-offset-4" onClick={closeQuickAdd}>
                Voir la fiche produit
              </Link>
            </div>
            <button type="button" className="icon-btn -mr-2 -mt-2" aria-label="Fermer" onClick={closeQuickAdd}>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-5 text-sm font-medium" id="qa-sizes">
            Choisissez votre taille
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-labelledby="qa-sizes">
            {product.sizes.map((s) => {
              const out = color.soldOut?.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  disabled={out}
                  className="chip disabled:cursor-not-allowed disabled:line-through disabled:opacity-40"
                  aria-label={out ? `Taille ${s}, épuisée` : `Taille ${s}`}
                  onClick={() => {
                    addToCart(product.slug, colorId, s);
                    closeQuickAdd();
                  }}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

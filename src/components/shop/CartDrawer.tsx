"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "../Modal";
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "../icons";
import { useShop } from "./ShopProvider";
import { colorSwatches, formatPrice } from "@/data/catalog";
import { paymentConfig } from "@/data/site";

export function CartDrawer() {
  const { cartOpen, closeCart, lines, count, subtotal, setQty, removeLine } = useShop();
  const [notice, setNotice] = useState(false);

  return (
    <Modal
      open={cartOpen}
      onClose={() => {
        setNotice(false);
        closeCart();
      }}
      variant="drawer-right"
      label="Panier"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-title text-3xl">Panier</h2>
          <span className="sr-only" aria-live="polite">
            {count} article{count > 1 ? "s" : ""} dans le panier
          </span>
          <button type="button" className="icon-btn" aria-label="Fermer le panier" onClick={closeCart}>
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="font-title text-2xl">Votre panier est vide</p>
            <p className="text-sm text-muted">Découvrez nos ensembles et ajoutez vos pièces préférées.</p>
            <Link href="/collection" className="btn btn-primary" onClick={closeCart}>
              Découvrir la collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((l) => {
                const sw = colorSwatches[l.colorId];
                return (
                  <li key={l.key} className="flex gap-4 py-4">
                    <Link href={`/produit/${l.slug}?couleur=${l.colorId}`} onClick={closeCart} className="relative h-28 w-[90px] shrink-0 overflow-hidden rounded bg-surface-2">
                      <Image src={l.image} alt={`${l.product.name}, coloris ${sw.name}`} fill sizes="90px" className="object-cover object-[50%_22%]" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium leading-snug">{l.product.name}</p>
                          <p className="mt-0.5 text-sm text-muted">
                            Taille {l.size} · {sw.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="icon-btn -mr-2 -mt-1 shrink-0"
                          aria-label={`Retirer ${l.product.name}, taille ${l.size}, ${sw.name}`}
                          onClick={() => removeLine(l.key)}
                        >
                          <TrashIcon className="h-[18px] w-[18px]" />
                        </button>
                      </div>
                      <p className="mt-1 text-sm tabular-nums">{formatPrice(l.product.price)}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex items-center rounded border border-line" role="group" aria-label={`Quantité de ${l.product.name}, taille ${l.size}`}>
                          <button type="button" className="icon-btn !h-10 !w-10 !rounded" aria-label="Diminuer la quantité" onClick={() => setQty(l.key, l.qty - 1)}>
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <output className="w-8 text-center text-sm tabular-nums" aria-live="polite">
                            {l.qty}
                          </output>
                          <button type="button" className="icon-btn !h-10 !w-10 !rounded" aria-label="Augmenter la quantité" disabled={l.qty >= 10} onClick={() => setQty(l.key, l.qty + 1)}>
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="font-medium tabular-nums">{formatPrice(l.lineTotal)}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-line bg-surface px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm">Sous-total</span>
                <span className="font-title text-3xl tabular-nums" data-testid="cart-subtotal">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">Livraison et taxes calculées au paiement.</p>
              <button
                type="button"
                className="btn btn-primary mt-4 w-full"
                onClick={() => {
                  if (!paymentConfig.connected) setNotice(true);
                }}
              >
                Commander
              </button>
              {notice ? (
                <p role="status" className="mt-3 rounded border border-line bg-bg p-3 text-sm">
                  Mode démonstration : aucun service de paiement n’est connecté. Aucune commande n’a été passée et aucun paiement n’a été effectué.
                </p>
              ) : null}
              <button type="button" className="mt-3 w-full text-center text-sm underline underline-offset-4" onClick={closeCart}>
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Modal } from "../Modal";
import { CartIcon, CloseIcon, HeartIcon } from "../icons";
import { useShop } from "./ShopProvider";
import { colorSwatches, formatPrice, type ColorId, type Product, type Size } from "@/data/catalog";
import { sizeGuide } from "@/data/site";

function Gallery({ product, colorId }: { product: Product; colorId: ColorId }) {
  const color = product.colors.find((c) => c.colorId === colorId) ?? product.colors[0]!;
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-md bg-surface-2">
        <ul
          ref={track}
          className="scroll-x snap-x snap-mandatory"
          aria-label={`Photos de ${product.name}`}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
          }}
        >
          {color.images.map((src, i) => (
            <li key={src} className="relative aspect-[4/5] w-full shrink-0 snap-center">
              <Image
                src={src}
                alt={`${product.name}, coloris ${colorSwatches[colorId].name}, vue ${i + 1} sur ${color.images.length}`}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[50%_22%]"
              />
            </li>
          ))}
        </ul>
        {product.badge ? <span className="badge pointer-events-none absolute left-3 top-3">{product.badge}</span> : null}
      </div>
      {color.images.length > 1 ? (
        <div className="mt-3 flex gap-2" role="group" aria-label="Choisir une photo">
          {color.images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Afficher la photo ${i + 1}`}
              aria-current={index === i}
              onClick={() => go(i)}
              className={`relative h-[72px] w-[58px] overflow-hidden rounded border transition-opacity ${index === i ? "border-fg" : "border-line opacity-70 hover:opacity-100"}`}
            >
              <Image src={src} alt="" fill sizes="60px" className="object-cover object-[50%_22%]" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ProductPurchase({ product, initialColor }: { product: Product; initialColor: ColorId }) {
  const uid = useId();
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  const [colorId, setColorId] = useState<ColorId>(initialColor);
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState(false);
  const [guide, setGuide] = useState(false);
  const sizesRef = useRef<HTMLFieldSetElement>(null);
  const color = product.colors.find((c) => c.colorId === colorId) ?? product.colors[0]!;
  const fav = isFavorite(product.slug);
  const sw = colorSwatches[colorId];
  const soldOut = size ? color.soldOut?.includes(size) : false;

  const changeColor = (id: ColorId) => {
    setColorId(id);
    const next = product.colors.find((c) => c.colorId === id);
    if (size && next?.soldOut?.includes(size)) setSize(null);
    // Reflète le coloris dans l'URL sans navigation (l'historique reste propre).
    const url = new URL(window.location.href);
    url.searchParams.set("couleur", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-[clamp(32px,5vw,72px)]">
      <Gallery key={colorId} product={product} colorId={colorId} />

      <div className="lg:pt-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-title text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.05]">{product.name}</h1>
            <p className="mt-2 text-2xl tabular-nums">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            className="heart icon-btn !h-12 !w-12 border border-line"
            data-active={fav}
            aria-pressed={fav}
            aria-label={fav ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
            onClick={() => toggleFavorite(product.slug)}
          >
            <HeartIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="mt-4 max-w-prose text-[0.97rem] leading-relaxed text-muted">{product.description}</p>

        <fieldset className="mt-7">
          <legend className="mb-2.5 text-sm">
            Coloris : <span className="font-medium">{sw.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {product.colors.map((c) => {
              const s = colorSwatches[c.colorId];
              return (
                <label key={c.colorId} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`${uid}-color`}
                    className="sr-only"
                    checked={c.colorId === colorId}
                    onChange={() => changeColor(c.colorId)}
                    aria-label={`Coloris ${s.name}`}
                  />
                  <span className="chip !min-w-0 !px-3.5" title={s.name}>
                    <span className="swatch !h-5 !w-5" style={{ backgroundColor: s.hex }} />
                    <span>{s.name}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-6" ref={sizesRef} tabIndex={-1}>
          <legend className="mb-2.5 flex w-full items-center justify-between gap-4 text-sm">
            <span>
              Taille : <span className="font-medium">{size ?? "à choisir"}</span>
            </span>
            <button type="button" className="underline underline-offset-4" onClick={() => setGuide(true)} aria-haspopup="dialog">
              Guide des tailles
            </button>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const out = color.soldOut?.includes(s);
              return (
                <label key={s} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`${uid}-size`}
                    className="sr-only"
                    value={s}
                    checked={size === s}
                    disabled={out}
                    onChange={() => {
                      setSize(s);
                      setError(false);
                    }}
                    aria-label={out ? `Taille ${s}, épuisée` : `Taille ${s}`}
                  />
                  <span className="chip min-w-[54px]">{s}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 rounded-md border border-line bg-surface p-4" aria-live="polite">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Variante sélectionnée</p>
          <p className="mt-1 font-medium">
            {product.name} · {sw.name} · {size ? `Taille ${size}` : "taille à choisir"}
          </p>
          {error ? (
            <p role="alert" className="mt-2 text-sm text-[#b3123f] dark:text-[#ff8aa8]">
              Choisissez une taille avant d’ajouter au panier.
            </p>
          ) : null}
        </div>

        <button
          type="button"
          className="btn btn-primary mt-5 w-full !min-h-[54px] text-base"
          disabled={soldOut}
          onClick={() => {
            if (!size) {
              setError(true);
              sizesRef.current?.focus();
              return;
            }
            addToCart(product.slug, colorId, size);
          }}
        >
          <CartIcon className="h-5 w-5" />
          {size ? `Ajouter au panier · ${size}` : "Ajouter au panier"}
        </button>

        <ul className="mt-8 grid gap-2 border-t border-line pt-6 text-sm">
          {product.details.map((d) => (
            <li key={d} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--gold)]" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <Modal open={guide} onClose={() => setGuide(false)} variant="center" label="Guide des tailles">
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-title text-3xl">Guide des tailles</h2>
            <button type="button" className="icon-btn -mr-2 -mt-1" aria-label="Fermer le guide des tailles" onClick={() => setGuide(false)}>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <caption className="sr-only">Correspondance des tailles en centimètres</caption>
              <thead>
                <tr className="border-b border-fg">
                  {sizeGuide.columns.map((c) => (
                    <th key={c} scope="col" className="py-2 pr-3 font-medium">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeGuide.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-line">
                    {r.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="py-2.5 pr-3 font-medium">
                          {cell}
                        </th>
                      ) : (
                        <td key={i} className="py-2.5 pr-3 tabular-nums">
                          {cell} cm
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted">{sizeGuide.note}</p>
        </div>
      </Modal>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "../Modal";
import { CloseIcon, SearchIcon } from "../icons";
import { useShop } from "./ShopProvider";
import { categories, filterProducts, formatPrice, getCategory, productImage } from "@/data/catalog";

function SearchBody({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const query = q.trim();
  const results = query.length >= 2 ? filterProducts({ q: query }) : [];

  return (
    <div className="p-4 sm:p-6">
      <form
        role="search"
        className="flex items-center gap-2 border-b border-fg pb-2"
        onSubmit={(e) => e.preventDefault()}
      >
        <SearchIcon className="h-5 w-5 shrink-0 text-muted" />
        <label htmlFor="site-search" className="sr-only">
          Rechercher dans le catalogue
        </label>
        <input
          id="site-search"
          type="search"
          autoFocus
          autoComplete="off"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher un ensemble, un coloris…"
          className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-muted"
        />
        <button type="button" className="icon-btn" aria-label="Fermer la recherche" onClick={onClose}>
          <CloseIcon className="h-5 w-5" />
        </button>
      </form>

      <div className="mt-4 min-h-24" aria-live="polite">
        {query.length < 2 ? (
          <div>
            <p className="text-sm text-muted">Parcourir par catégorie</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collection?categorie=${c.slug}`} className="chip" onClick={onClose}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : results.length === 0 ? (
          <div role="status">
            <p className="font-title text-2xl">Aucun résultat pour « {query} »</p>
            <p className="mt-1 text-sm text-muted">Vérifiez l’orthographe ou essayez « set », « legging », « noir »…</p>
            <Link href="/collection" className="btn btn-secondary mt-4" onClick={onClose}>
              Voir toute la collection
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted">
              {results.length} résultat{results.length > 1 ? "s" : ""}
            </p>
            <ul className="mt-2 divide-y divide-line">
              {results.slice(0, 8).map((p) => (
                <li key={p.slug}>
                  <Link href={`/produit/${p.slug}`} className="flex items-center gap-4 py-3 hover:opacity-80" onClick={onClose}>
                    <span className="relative h-[72px] w-[58px] shrink-0 overflow-hidden rounded bg-surface-2">
                      <Image src={productImage(p)} alt="" fill sizes="60px" className="object-cover object-[50%_22%]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{p.name}</span>
                      <span className="block text-sm text-muted">{getCategory(p.category)?.label}</span>
                    </span>
                    <span className="tabular-nums">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/collection?q=${encodeURIComponent(query)}`} className="mt-3 inline-block text-sm underline underline-offset-4" onClick={onClose}>
              Voir tous les résultats dans la collection
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export function SearchDialog() {
  const { searchOpen, closeSearch } = useShop();
  return (
    <Modal open={searchOpen} onClose={closeSearch} variant="top-sheet" label="Recherche">
      <SearchBody onClose={closeSearch} />
    </Modal>
  );
}

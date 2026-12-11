"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPersistedStore } from "@/lib/persisted-store";
import { getProduct, isColorId, isSize, productImage, type ColorId, type Product, type Size } from "@/data/catalog";

export interface CartLine {
  slug: string;
  colorId: ColorId;
  size: Size;
  qty: number;
}
export interface ResolvedLine extends CartLine {
  key: string;
  product: Product;
  image: string;
  lineTotal: number;
}

const MAX_QTY = 10;
export const lineKey = (l: Pick<CartLine, "slug" | "colorId" | "size">) => `${l.slug}|${l.colorId}|${l.size}`;

function validateCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const out: CartLine[] = [];
  for (const r of raw) {
    if (!r || typeof r !== "object") continue;
    const { slug, colorId, size, qty } = r as Record<string, unknown>;
    if (typeof slug !== "string" || typeof colorId !== "string" || typeof size !== "string") continue;
    const p = getProduct(slug);
    if (!p || !isColorId(colorId) || !isSize(size)) continue;
    if (!p.colors.some((c) => c.colorId === colorId) || !p.sizes.includes(size)) continue;
    const q = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(qty) || 1)));
    out.push({ slug, colorId, size, qty: q });
  }
  return out;
}
function validateFavs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((s): s is string => typeof s === "string" && !!getProduct(s));
}

const EMPTY_CART: CartLine[] = [];
const EMPTY_FAVS: string[] = [];
const cartStore = createPersistedStore<CartLine[]>("evolyka.cart.v1", EMPTY_CART, validateCart);
const favStore = createPersistedStore<string[]>("evolyka.favorites.v1", EMPTY_FAVS, validateFavs);

interface QuickAdd {
  slug: string;
  colorId: ColorId;
}

interface ShopContextValue {
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  addToCart: (slug: string, colorId: ColorId, size: Size, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  quickAdd: QuickAdd | null;
  openQuickAdd: (q: QuickAdd) => void;
  closeQuickAdd: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop doit être utilisé dans <ShopProvider>");
  return ctx;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const favorites = useSyncExternalStore(favStore.subscribe, favStore.getSnapshot, favStore.getServerSnapshot);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickAdd, setQuickAdd] = useState<QuickAdd | null>(null);

  const lines = useMemo<ResolvedLine[]>(
    () =>
      cart.flatMap((l) => {
        const product = getProduct(l.slug);
        if (!product) return [];
        return [{ ...l, key: lineKey(l), product, image: productImage(product, l.colorId), lineTotal: product.price * l.qty }];
      }),
    [cart],
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);

  const addToCart = useCallback((slug: string, colorId: ColorId, size: Size, qty = 1) => {
    const current = cartStore.getSnapshot();
    const key = lineKey({ slug, colorId, size });
    const existing = current.find((l) => lineKey(l) === key);
    const next = existing
      ? current.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      : [...current, { slug, colorId, size, qty: Math.min(MAX_QTY, qty) }];
    cartStore.set(next);
    setCartOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    const current = cartStore.getSnapshot();
    cartStore.set(
      qty <= 0
        ? current.filter((l) => lineKey(l) !== key)
        : current.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    );
  }, []);
  const removeLine = useCallback((key: string) => cartStore.set(cartStore.getSnapshot().filter((l) => lineKey(l) !== key)), []);

  const toggleFavorite = useCallback((slug: string) => {
    const cur = favStore.getSnapshot();
    favStore.set(cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]);
  }, []);

  const value = useMemo<ShopContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      favorites,
      isFavorite: (slug) => favorites.includes(slug),
      toggleFavorite,
      addToCart,
      setQty,
      removeLine,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      searchOpen,
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      menuOpen,
      setMenuOpen,
      quickAdd,
      openQuickAdd: setQuickAdd,
      closeQuickAdd: () => setQuickAdd(null),
    }),
    [lines, count, subtotal, favorites, toggleFavorite, addToCart, setQty, removeLine, cartOpen, searchOpen, menuOpen, quickAdd],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

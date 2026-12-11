"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BrandSignature } from "./Brand";
import { BagIcon, ChevronDownIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";
import { Modal } from "./Modal";
import { SocialLinks } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";
import { useShop } from "./shop/ShopProvider";
import { categories } from "@/data/catalog";
import { navLinks } from "@/data/site";

function ClothingMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          btnRef.current?.focus();
        }
      }}
    >
      <button
        ref={btnRef}
        type="button"
        className="nav-link"
        data-active={active}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        Vêtements
        <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 pt-3"
      >
        <ul className="rounded-lg border border-line bg-bg p-2 shadow-[var(--shadow)]">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/collection?categorie=${c.slug}`}
                className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-surface"
                onClick={() => setOpen(false)}
              >
                {c.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-line pt-1">
            <Link href="/collection" className="block rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface" onClick={() => setOpen(false)}>
              Tout voir
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openCart, openSearch, menuOpen, setMenuOpen } = useShop();

  // Ferme le menu mobile à chaque navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex h-[60px] w-full max-w-[1360px] items-center justify-between gap-3 px-3 sm:px-5 lg:h-[74px] lg:px-[clamp(16px,3.4vw,44px)]">
        {/* Mobile : menu + signature */}
        <div className="flex items-center gap-1 lg:hidden">
          <button type="button" className="icon-btn" aria-label="Ouvrir le menu" aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>
            <MenuIcon className="h-[22px] w-[22px]" />
          </button>
          <Link href="/" aria-label="EVOLYKA, accueil" className="ml-0.5">
            <BrandSignature compact />
          </Link>
        </div>

        {/* Desktop : signature */}
        <Link href="/" aria-label="EVOLYKA, accueil" className="hidden shrink-0 lg:block">
          <BrandSignature />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-[clamp(18px,2.4vw,34px)] lg:flex">
          {navLinks.map((l) =>
            "menu" in l && l.menu ? (
              <ClothingMenu key={l.label} active={pathname.startsWith("/produit")} />
            ) : (
              <Link key={l.label} href={l.href} className="nav-link" aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-0 lg:gap-0.5">
          <SocialLinks className="hidden lg:inline-flex" iconClass="h-[22px] w-[22px]" />
          <button type="button" className="icon-btn" aria-label="Rechercher" aria-haspopup="dialog" onClick={openSearch}>
            <SearchIcon className="h-[21px] w-[21px]" />
          </button>
          <Link href="/compte" className="icon-btn hidden lg:inline-grid" aria-label="Mon compte et mes favoris">
            <UserIcon className="h-[21px] w-[21px]" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn"
            aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
            aria-haspopup="dialog"
            onClick={openCart}
          >
            <BagIcon className="h-[22px] w-[22px]" />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#0d0b0a] px-1 text-[10px] font-medium leading-none text-white ring-2 ring-bg dark:bg-[#e8c98a] dark:text-[#0d0b0a]"
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      <Modal open={menuOpen} onClose={() => setMenuOpen(false)} variant="drawer-left" label="Menu">
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between">
            <BrandSignature compact />
            <button type="button" className="icon-btn" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)}>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Menu mobile" className="mt-8 flex flex-col">
            {[
              { href: "/", label: "Accueil" },
              { href: "/collection", label: "Collection" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-line py-3.5 font-title text-2xl" onClick={() => setMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted">Vêtements</p>
            <ul className="grid grid-cols-2 gap-x-4">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collection?categorie=${c.slug}`} className="block border-b border-line py-3 text-[0.95rem]" onClick={() => setMenuOpen(false)}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            {[
              { href: "/a-propos", label: "À propos" },
              { href: "/contact", label: "Contact" },
              { href: "/compte", label: "Mon compte et favoris" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-line py-3.5 font-title text-2xl" onClick={() => setMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <SocialLinks />
          </div>
        </div>
      </Modal>
    </header>
  );
}

import Link from "next/link";
import { ArrowRightIcon } from "../icons";
import { ProductCard } from "../shop/ProductCard";
import { getNewArrivals } from "@/data/catalog";

export function NewArrivals() {
  const items = getNewArrivals();
  return (
    <section id="nouveautes" aria-labelledby="nouveautes-title" className="wrap pb-3 pt-6 lg:pt-7">
      <div className="mb-4 flex items-end justify-between gap-4 lg:mb-5">
        <h2 id="nouveautes-title" className="font-title text-brand-grad text-[clamp(2.4rem,4.2vw,3.5rem)] leading-none">
          Nouveautés
        </h2>
        <Link href="/collection" className="link-arrow inline-flex items-center gap-2 pb-1 text-[0.85rem] text-link">
          <span className="hidden sm:inline">Voir toute la collection</span>
          <span className="sm:hidden">Tout voir</span>
          <ArrowRightIcon className="arrow h-[17px] w-[17px]" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-[clamp(10px,1.2vw,18px)]">
        {items.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 2} />
        ))}
      </div>
    </section>
  );
}

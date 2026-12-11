import Link from "next/link";
import { ArrowRightIcon } from "../icons";
import { Media } from "../Media";
import { products } from "@/data/catalog";

/** Bandeau de navigation : la boutique ne vend que des sets (pas de vente au détail). */
export function CategoryStrip() {
  return (
    <section aria-label="Nos sets" className="bg-gradient-to-b from-surface/70 to-bg pb-0 pt-5 lg:pt-5">
      <div className="wrap">
        <ul className="scroll-x scroll-px-4 -mx-4 gap-4 px-4 pb-3 sm:mx-0 sm:px-0 sm:scroll-px-0 lg:flex lg:justify-center lg:gap-[clamp(24px,4vw,64px)] lg:pb-0">
          {products.map((p) => (
            <li key={p.slug} className="snap-item w-[112px] shrink-0 sm:w-[132px] lg:w-[clamp(104px,12.6vw,172px)]">
              <Link href={`/produit/${p.slug}`} className="group flex flex-col items-center gap-3" prefetch={false}>
                <span className="relative block aspect-square w-full overflow-hidden rounded-full border border-line bg-surface-2">
                  <Media src={p.colors[0]!.images[0]!} className="zoom-img object-[50%_22%]" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.92rem]">
                  {p.name}
                  <ArrowRightIcon className="arrow h-[15px] w-[15px]" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

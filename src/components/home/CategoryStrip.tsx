import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "../icons";
import { categories } from "@/data/catalog";

export function CategoryStrip() {
  return (
    <section aria-label="Catégories" className="bg-gradient-to-b from-surface/70 to-bg pb-0 pt-5 lg:pt-5">
      <div className="wrap">
        <ul className="scroll-x scroll-px-4 -mx-4 gap-4 px-4 pb-3 sm:mx-0 sm:px-0 sm:scroll-px-0 lg:grid lg:grid-cols-6 lg:gap-3 lg:pb-0">
          {categories.map((c) => (
            <li key={c.slug} className="snap-item w-[112px] shrink-0 sm:w-[132px] lg:w-auto">
              <Link href={`/collection?categorie=${c.slug}`} className="group flex flex-col items-center gap-3" prefetch={false}>
                <span className="relative block aspect-square w-full max-w-[clamp(104px,12.6vw,172px)] overflow-hidden rounded-full border border-line bg-surface-2">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1360px) 172px, (min-width: 1024px) 13vw, 132px"
                    className="zoom-img object-cover"
                  />
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.92rem]">
                  {c.label}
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

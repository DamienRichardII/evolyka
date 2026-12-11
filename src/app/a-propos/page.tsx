import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { aboutContent } from "@/data/site";

export const metadata: Metadata = { title: "À propos" };

export default function AboutPage() {
  return (
    <>
      <section className="hero-brand">
        <div className="wrap py-14 text-center lg:py-20">
          <p className="text-xs tracking-[0.34em] text-[#6b5f50] dark:text-[#b7ab97]">À PROPOS</p>
          <h1 className="font-title text-brand-grad mx-auto mt-4 max-w-[18ch] text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.05]">{aboutContent.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-[#3b342d] dark:text-[#d8cfbf]">{aboutContent.intro}</p>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div className="relative aspect-[5/4] overflow-hidden rounded-md bg-surface-2">
          <Image src="/images/banners/banner-rose.webp" alt="Sportive EVOLYKA en brassière rose" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[30%_30%]" />
        </div>
        <div>
          <h2 className="font-title text-[clamp(1.9rem,3vw,2.6rem)]">Ce qui nous guide</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {aboutContent.values.map((v) => (
              <li key={v.title} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h3 className="font-title text-2xl text-brand-grad">{v.title}</h3>
                <p className="text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">{aboutContent.closing}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collection" className="btn btn-primary">
              Voir la collection
              <ArrowRightIcon className="arrow h-[18px] w-[18px]" />
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

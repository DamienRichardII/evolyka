import type { Metadata } from "next";
import Link from "next/link";
import { Media } from "@/components/Media";
import { ArrowRightIcon } from "@/components/icons";
import { aboutContent } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "EVOLYKA, vêtements de sport féminins : confort, style et accessibilité. Evolve at your own pace.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero-brand">
        <div className="wrap py-14 text-center lg:py-20">
          <p className="text-xs tracking-[0.34em] text-[#b7ab97]">{aboutContent.eyebrow.toUpperCase()}</p>
          <h1 className="font-title text-brand-grad mx-auto mt-4 max-w-[24ch] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05]">{aboutContent.title}</h1>
        </div>
      </section>

      <section className="wrap grid items-start gap-8 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-2 lg:sticky lg:top-28">
          <Media src="/videos/m5.mp4" label="Deux sportives en tenues EVOLYKA" className="object-[50%_30%]" />
        </div>
        <div>
          <h2 className="font-title text-[clamp(1.9rem,3vw,2.6rem)]">{aboutContent.storyTitle}</h2>
          <p className="mt-5 font-title text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug">{aboutContent.lead}</p>
          <div className="mt-6 grid gap-4 leading-relaxed text-muted">
            {aboutContent.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <blockquote className="my-8 border-l-2 border-[#d7a640] pl-5 font-title text-[clamp(1.3rem,2vw,1.7rem)] leading-snug">{aboutContent.quote}</blockquote>
          <div className="grid gap-4 leading-relaxed text-muted">
            {aboutContent.afterQuote.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <p className="mt-8 font-title text-3xl text-brand-grad">{aboutContent.closing}</p>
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

import Image from "next/image";
import Link from "next/link";
import { BrandLogoVertical } from "../Brand";
import { ArrowRightIcon } from "../icons";
import { brand } from "@/data/site";

export function Hero() {
  return (
    <section aria-label="EVOLYKA, sportswear pour femmes" className="grid lg:h-[40vw] lg:max-h-[640px] lg:min-h-[400px] lg:grid-cols-[1.03fr_1fr]">
      {/* Bloc marque */}
      <div className="hero-brand flex flex-col items-center justify-center px-5 py-9 text-center sm:py-12 lg:px-[3vw] lg:py-0">
        <div className="fade-up flex flex-col items-center">
          <BrandLogoVertical priority className="h-auto w-[clamp(230px,72vw,330px)] lg:w-[clamp(250px,35vw,520px)]" />
          <p className="mt-[clamp(8px,1.2vw,18px)] font-title text-[clamp(0.95rem,1.55vw,1.5rem)] tracking-[0.3em] text-[#1a1612] dark:text-[#f6f0e4]">
            <span className="mr-[-0.34em] whitespace-nowrap">{brand.tagline}</span>
          </p>
          <p className="mt-[clamp(8px,1vw,14px)] flex items-center gap-3 text-[clamp(0.56rem,0.8vw,0.75rem)] tracking-[0.36em] text-[#6b5f50] dark:text-[#b7ab97]">
            <span className="h-px w-[clamp(20px,5vw,60px)] bg-current opacity-50" />
            <span className="mr-[-0.36em]">{brand.descriptor}</span>
            <span className="h-px w-[clamp(20px,5vw,60px)] bg-current opacity-50" />
          </p>
        </div>
        <div className="fade-up-2 mt-[clamp(18px,2.6vw,38px)] flex w-full max-w-[460px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
          <Link href="/collection" className="btn btn-primary">
            Découvrir la collection
            <ArrowRightIcon className="arrow h-[18px] w-[18px]" />
          </Link>
          <Link href="/#nouveautes" className="btn btn-secondary bg-white/60 dark:bg-transparent">
            Nos nouveautés
            <ArrowRightIcon className="arrow h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>

      {/* Photographie */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a1f19] sm:aspect-[16/11] lg:aspect-auto">
        <Image
          src="/images/hero/hero-desktop.webp"
          alt="Sportive en ensemble noir EVOLYKA"
          fill
          priority
          sizes="(min-width: 1024px) 49vw, 100vw"
          className="object-cover object-[36%_30%]"
        />
        <div className="hero-photo-shade-mobile absolute inset-0 lg:hidden" aria-hidden="true" />
        <div className="hero-photo-shade absolute inset-0 hidden lg:block" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-[#f6f0e4] sm:p-8 lg:inset-x-auto lg:bottom-auto lg:left-[68%] lg:right-[4%] lg:top-[22%] lg:p-0">
          <p className="font-title text-[clamp(1.35rem,5.6vw,1.9rem)] leading-[1.25] tracking-[0.05em] lg:text-[clamp(0.95rem,1.85vw,1.7rem)]">
            {brand.manifesto.map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </p>
          <span className="gold-rule my-3 w-12 lg:my-[clamp(10px,1.5vw,22px)] lg:w-[clamp(32px,3.5vw,56px)]" />
          <p className="max-w-[16ch] text-[0.72rem] leading-relaxed tracking-[0.1em] text-[#ece3d2] lg:text-[clamp(0.55rem,0.82vw,0.78rem)]">{brand.manifestoLine}</p>
        </div>
      </div>
    </section>
  );
}

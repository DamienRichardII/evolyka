import Link from "next/link";
import { BrandLogoVertical } from "../Brand";
import { ArrowRightIcon } from "../icons";
import { brand } from "@/data/site";

export function Hero() {
  return (
    <section aria-label="EVOLYKA, sportswear pour femmes" className="hero-brand flex min-h-[min(40vw,640px)] items-center justify-center px-5 py-14 text-center sm:py-16 lg:min-h-[max(400px,min(40vw,640px))] lg:py-12">
      <div className="flex w-full flex-col items-center">
        <div className="fade-up">
          <BrandLogoVertical priority className="h-auto w-[clamp(240px,68vw,380px)] lg:w-[clamp(300px,32vw,500px)]" />
        </div>
        <p className="fade-up mt-[clamp(14px,1.8vw,26px)] font-title text-[clamp(0.95rem,1.5vw,1.4rem)] tracking-[0.3em] text-[#f6f0e4]">
          <span className="mr-[-0.3em] whitespace-nowrap">{brand.tagline}</span>
        </p>
        <div className="fade-up-2 mt-[clamp(22px,3vw,42px)] flex w-full max-w-[460px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
          <Link href="/collection" className="btn btn-primary">
            Découvrir la collection
            <ArrowRightIcon className="arrow h-[18px] w-[18px]" />
          </Link>
          <Link href="/#nouveautes" className="btn btn-outline-light">
            Nos nouveautés
            <ArrowRightIcon className="arrow h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

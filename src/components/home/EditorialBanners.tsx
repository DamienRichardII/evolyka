import { Media } from "../Media";
import Link from "next/link";
import { ArrowRightIcon, valueIcons } from "../icons";
import { editorial } from "@/data/site";

export function EditorialBanners() {
  return (
    <section aria-label="L’univers EVOLYKA" className="wrap grid gap-3 pb-5 pt-2 lg:grid-cols-2 lg:gap-[clamp(10px,1.2vw,18px)] lg:pb-5 lg:pt-3">
      <article className="relative isolate flex min-h-[260px] items-center overflow-hidden rounded-md bg-[#17110e] lg:h-[clamp(230px,25vw,350px)]">
        <Media src="/photos/flatlay-noir.webp" label="Ensemble noir EVOLYKA : brassière, veste et legging" className="-z-10 object-[75%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f0a08]/90 via-[#0f0a08]/55 to-transparent" aria-hidden="true" />
        <div className="p-6 text-[#f6f0e4] sm:p-9 lg:p-[clamp(20px,3vw,44px)]">
          <h2 className="max-w-[15ch] font-title text-[clamp(1.5rem,2.6vw,2.4rem)] uppercase leading-[1.1] tracking-[0.04em]">{editorial.dark.title}</h2>
          <span className="gold-rule my-4 w-12" />
          <Link href="/collection" className="btn btn-outline-light mt-1 min-h-[44px]">
            {editorial.dark.cta}
            <ArrowRightIcon className="arrow h-[17px] w-[17px]" />
          </Link>
        </div>
      </article>

      <article className="relative isolate flex min-h-[260px] items-stretch justify-end overflow-hidden rounded-md bg-surface-2 lg:h-[clamp(230px,25vw,350px)]">
        <Media src="/videos/m1.mp4" label="Sportive en ensemble rose EVOLYKA" className="-z-10 object-[50%_30%]" />
        <div className="ml-auto flex w-[56%] items-center bg-gradient-to-l from-[#efeae4] via-[#efeae4]/90 to-transparent p-5 pl-10 text-[#14110f] dark:from-[#12100e] dark:via-[#12100e]/85 dark:text-[#f6f0e4] sm:w-[48%] lg:w-[46%]">
          <ul className="flex w-full flex-col gap-[clamp(10px,1.7vw,24px)]">
            {editorial.rose.values.map((v) => {
              const Icon = valueIcons[v.icon];
              return (
                <li key={v.label} className="flex items-center gap-4 text-[clamp(0.9rem,1.2vw,1.05rem)]">
                  <Icon className="h-[clamp(28px,2.8vw,36px)] w-[clamp(28px,2.8vw,36px)] shrink-0" />
                  <span className="font-title text-[1.15em] font-medium">{v.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </article>
    </section>
  );
}

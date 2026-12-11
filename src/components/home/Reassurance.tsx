import { reassuranceIcons } from "../icons";
import { reassurance } from "@/data/site";

export function Reassurance() {
  return (
    <section aria-label="Nos engagements" className="border-y border-line bg-bg">
      <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
        {reassurance.map((r, i) => {
          const Icon = reassuranceIcons[r.icon];
          return (
            <li
              key={r.icon}
              className={`flex items-center justify-center gap-3 px-2 py-4 sm:gap-4 lg:py-[clamp(12px,1.5vw,18px)] ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
            >
              <Icon className="h-[clamp(28px,3.3vw,40px)] w-[clamp(28px,3.3vw,40px)] shrink-0" />
              <span className="text-[clamp(0.7rem,0.95vw,0.82rem)] leading-snug">
                {r.lines.map((l, k) => (
                  <span key={k} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

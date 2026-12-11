import { InstagramIcon, TikTokIcon } from "./icons";
import { social } from "@/data/site";

/** Icônes sociales. Sans URL officielle (voir data/site.ts), l'icône reste visible mais non cliquable. */
export function SocialLinks({ className = "", iconClass = "h-[21px] w-[21px]" }: { className?: string; iconClass?: string }) {
  const items = [
    { ...social.instagram, Icon: InstagramIcon },
    { ...social.tiktok, Icon: TikTokIcon },
  ];
  return (
    <span className={`${className || "inline-flex"} items-center`}>
      {items.map(({ label, url, Icon }) =>
        url ? (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
            <Icon className={iconClass} />
          </a>
        ) : (
          <span key={label} className="icon-btn" role="img" aria-label={`${label} (lien à renseigner)`} title="Lien à renseigner">
            <Icon className={iconClass} />
          </span>
        ),
      )}
    </span>
  );
}

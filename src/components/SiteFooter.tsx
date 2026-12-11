import Link from "next/link";
import { NewsletterBand } from "./NewsletterBand";
import { legal } from "@/data/site";

export function SiteFooter() {
  return (
    <footer>
      <NewsletterBand />
      <div className="border-t border-line bg-surface">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-4 text-xs text-muted sm:flex-row">
          <p>{legal.line}</p>
          <nav aria-label="Liens utiles" className="flex gap-5">
            <Link href="/a-propos" className="hover:text-fg">
              À propos
            </Link>
            <Link href="/contact" className="hover:text-fg">
              Contact
            </Link>
            <Link href="/compte" className="hover:text-fg">
              Mon compte
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

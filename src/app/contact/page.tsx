import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { contactConfig } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="wrap grid gap-10 py-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-16">
      <div>
        <p className="text-xs tracking-[0.34em] text-muted">CONTACT</p>
        <h1 className="font-title text-brand-grad mt-3 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.05]">Parlons ensemble</h1>
        <p className="mt-5 max-w-md text-muted">
          Une question sur une pièce, une taille ou une commande ? Écrivez-nous, la communauté EVOLYKA vous répond.
        </p>
        <dl className="mt-8 grid gap-4 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-muted">E-mail</dt>
            <dd className="mt-1">
              <a href={`mailto:${contactConfig.email}`} className="underline underline-offset-4">
                {contactConfig.email}
              </a>
            </dd>
          </div>
          <div id="reseaux">
            <dt className="text-xs uppercase tracking-[0.16em] text-muted">Réseaux sociaux</dt>
            <dd className="-ml-2 mt-1">
              <SocialLinks />
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}

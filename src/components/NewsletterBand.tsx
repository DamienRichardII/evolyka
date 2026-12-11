"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ArrowRightIcon } from "./icons";
import { SocialLinks } from "./SocialLinks";
import { newsletter } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterBand() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [demo, setDemo] = useState(false);

  return (
    <section aria-labelledby={`${id}-t`} className="mt-2 border-t border-line bg-bg">
      <div className="wrap grid items-center gap-5 py-6 lg:grid-cols-[1fr_1.1fr_auto] lg:gap-[clamp(20px,3vw,44px)] lg:py-5">
        <div>
          <h2 id={`${id}-t`} className="font-title text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">
            {newsletter.title}
          </h2>
          <p className="mt-1 text-[0.82rem] text-muted">{newsletter.text}</p>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setDemo(false);
            if (!EMAIL_RE.test(email.trim())) {
              setError("Saisissez une adresse e-mail valide, par exemple prenom@exemple.fr.");
              return;
            }
            setError("");
            // Aucun service d'envoi n'est connecté : on le dit, sans fausse confirmation.
            if (!newsletter.connected) setDemo(true);
          }}
        >
          <div className="flex">
            <label htmlFor={`${id}-e`} className="sr-only">
              Adresse e-mail
            </label>
            <input
              id={`${id}-e`}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              aria-invalid={!!error}
              aria-describedby={`${id}-m`}
              className="min-h-[48px] min-w-0 flex-1 rounded-l border border-r-0 border-line bg-bg px-4 text-[0.92rem] placeholder:text-muted"
            />
            <button type="submit" className="btn btn-primary !rounded-l-none !rounded-r">
              S’inscrire
              <ArrowRightIcon className="arrow h-[17px] w-[17px]" />
            </button>
          </div>
          <div id={`${id}-m`} className="min-h-0">
            {error ? (
              <p role="alert" className="mt-2 text-sm text-[#b3123f] dark:text-[#ff8aa8]">
                {error}
              </p>
            ) : null}
            {demo ? (
              <p role="status" className="mt-2 text-sm text-muted">
                L’inscription à la newsletter n’est pas encore disponible. Votre adresse n’a pas été enregistrée, merci de réessayer bientôt.
              </p>
            ) : null}
          </div>
        </form>

        <div className="flex items-center gap-4 lg:border-l lg:border-line lg:pl-[clamp(16px,2vw,32px)]">
          <SocialLinks />
          <span className="inline-flex flex-col items-start">
            <Image src="/brand/wordmark.png" alt="EVOLYKA" width={1400} height={176} className="h-[15px] w-auto" />
            <span className="mt-1 h-[2px] w-full bg-gradient-to-r from-[#e5ad55] via-[#da4e9b] to-transparent" />
          </span>
        </div>
      </div>
    </section>
  );
}

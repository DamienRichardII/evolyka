"use client";

import { useId, useState } from "react";
import { contactConfig } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState({ name: "", email: "", topic: contactConfig.topics[0] as string, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [demo, setDemo] = useState(false);
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const field = "mt-1.5 w-full rounded border border-line bg-bg px-4 py-3 text-[0.95rem] aria-[invalid=true]:border-[#b3123f]";

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setDemo(false);
        const next: Errors = {};
        if (values.name.trim().length < 2) next.name = "Indiquez votre nom (2 caractères minimum).";
        if (!EMAIL_RE.test(values.email.trim())) next.email = "Saisissez une adresse e-mail valide.";
        if (values.message.trim().length < 10) next.message = "Votre message doit contenir au moins 10 caractères.";
        setErrors(next);
        if (Object.keys(next).length) {
          const first = Object.keys(next)[0];
          document.getElementById(`${id}-${first}`)?.focus();
          return;
        }
        // Pas de service d'envoi : on ouvre la messagerie de la personne avec le message prérempli.
        const subject = encodeURIComponent(`[Site EVOLYKA] ${values.topic}`);
        const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
        setDemo(true);
        window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
      }}
    >
      <div>
        <label htmlFor={`${id}-name`} className="text-sm font-medium">
          Nom
        </label>
        <input id={`${id}-name`} className={field} autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-e` : undefined} />
        {errors.name ? (
          <p id={`${id}-name-e`} role="alert" className="mt-1.5 text-sm text-[#b3123f] dark:text-[#ff8aa8]">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          E-mail
        </label>
        <input id={`${id}-email`} type="email" className={field} autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-e` : undefined} />
        {errors.email ? (
          <p id={`${id}-email-e`} role="alert" className="mt-1.5 text-sm text-[#b3123f] dark:text-[#ff8aa8]">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${id}-topic`} className="text-sm font-medium">
          Sujet
        </label>
        <select id={`${id}-topic`} className={field} value={values.topic} onChange={set("topic")}>
          {contactConfig.topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="text-sm font-medium">
          Message
        </label>
        <textarea id={`${id}-message`} rows={6} className={field} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id}-message-e` : undefined} />
        {errors.message ? (
          <p id={`${id}-message-e`} role="alert" className="mt-1.5 text-sm text-[#b3123f] dark:text-[#ff8aa8]">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Envoyer le message
        </button>
        {demo ? (
          <p role="status" className="mt-4 rounded border border-line bg-surface p-3 text-sm">
            Votre messagerie s’ouvre avec votre message prêt à partir : il ne sera envoyé qu’une fois que vous aurez validé l’envoi dans votre application. Rien ne s’ouvre ? Écrivez-nous à {contactConfig.email}.
          </p>
        ) : null}
      </div>
    </form>
  );
}

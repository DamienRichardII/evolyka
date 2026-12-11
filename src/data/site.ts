/**
 * Contenu éditorial et réglages de la marque, centralisés pour être validés
 * par EVOLYKA avant publication. Rien de ce qui est ici n'est codé en dur
 * dans les composants.
 */

export const brand = {
  name: "EVOLYKA",
  tagline: "ÉVOLUE AVEC CONFIANCE",
  descriptor: "SPORTSWEAR POUR FEMMES",
  manifesto: ["DISCIPLINE", "CONFORT", "CONFIANCE"],
  manifestoLine: "PLUS QU’UNE MARQUE, UNE COMMUNAUTÉ.",
} as const;

/** URL officielles à renseigner. Vide = icône affichée mais non cliquable. */
export const social = {
  instagram: { label: "Instagram", url: "" }, // TODO: ex. https://www.instagram.com/<compte-officiel>
  tiktok: { label: "TikTok", url: "" }, // TODO: ex. https://www.tiktok.com/@<compte-officiel>
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/collection", label: "Collection" },
  { href: "/collection", label: "Vêtements", menu: true },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

/** Textes de réassurance : conditions commerciales à valider par la marque. */
export const reassurance = [
  { icon: "truck", lines: ["Livraison en France", "et à l’international"] },
  { icon: "card", lines: ["Paiement sécurisé"] },
  { icon: "box", lines: ["Retours sous 14 jours"] },
  { icon: "community", lines: ["Une communauté", "engagée"] },
] as const;

export const editorial = {
  dark: {
    title: "Des pièces qui vous suivent au quotidien",
    cta: "Voir la collection",
  },
  rose: {
    values: [
      { icon: "dumbbell", label: "Sport" },
      { icon: "heart", label: "Bien-être" },
      { icon: "diamond", label: "Confiance" },
      { icon: "community", label: "Communauté" },
    ],
  },
} as const;

export const newsletter = {
  title: "Rejoignez la communauté Evolyka",
  text: "Soyez les premières informées de nos nouveautés et offres exclusives.",
  /** Aucun service connecté pour l'instant : l'action le dit clairement. */
  connected: false,
} as const;

export const contactConfig = {
  connected: false,
  email: "", // TODO: adresse de contact officielle
  topics: ["Une question sur une commande", "Taille et conseils", "Presse et partenariats", "Autre"],
} as const;

export const paymentConfig = { connected: false } as const;

/** Guide des tailles indicatif (cm) : à valider par la marque. */
export const sizeGuide = {
  note: "Mesures indicatives, à valider par la marque avant publication.",
  columns: ["Taille", "Poitrine", "Taille (ceinture)", "Hanches"],
  rows: [
    ["XS", "80–84", "60–64", "86–90"],
    ["S", "84–88", "64–68", "90–94"],
    ["M", "88–92", "68–72", "94–98"],
    ["L", "92–96", "72–76", "98–102"],
    ["XL", "96–100", "76–80", "102–106"],
  ],
} as const;

export const aboutContent = {
  title: "Plus qu’une marque, une communauté",
  intro:
    "EVOLYKA habille les femmes qui avancent : des pièces de sportswear pensées pour le confort, la liberté de mouvement et la confiance en soi, de la séance d’entraînement à la vie de tous les jours.",
  values: [
    { title: "Discipline", text: "Chaque pièce est dessinée pour accompagner la régularité, séance après séance." },
    { title: "Confort", text: "Des coupes ajustées et un maintien pensé pour bouger sans y penser." },
    { title: "Confiance", text: "Des lignes qui mettent en valeur, des coloris qui donnent envie de s’engager." },
  ],
  closing:
    "Notre communauté est au cœur du projet : elle inspire les collections, les coloris et les prochaines nouveautés. Texte de démonstration, à remplacer par le récit officiel de la marque.",
} as const;

export const legal = {
  line: "© EVOLYKA. Tous droits réservés.",
  // TODO: mentions légales, CGV, politique de confidentialité
} as const;

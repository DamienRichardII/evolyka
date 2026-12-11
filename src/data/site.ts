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
  instagram: { label: "Instagram", url: "https://www.instagram.com/evolyka_official" },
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
  email: "Catherinekeita28@gmail.com",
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
  eyebrow: "Women’s Activewear",
  title: "Evolve at your own pace.",
  storyTitle: "Notre histoire",
  lead: "EVOLYKA est née d’une conviction : chaque femme mérite de se sentir belle, forte et bien dans son corps, peu importe son parcours.",
  paragraphs: [
    "Nous savons que se lancer dans le sport n’est pas toujours facile. Il y a celles qui n’osent pas commencer, celles qui manquent de confiance, celles qui ont peur du regard des autres. Il y a aussi ces femmes qui, après une grossesse, voient leur corps changer et cherchent parfois à se retrouver.",
    "Nous pensons à toutes ces femmes. À celles qui débutent, à celles qui reprennent, à celles qui avancent à leur rythme. Parce que le sport ne devrait pas être réservé à certaines femmes, ni devenir un luxe.",
    "C’est pourquoi nous avons créé EVOLYKA : une marque de vêtements de sport féminins qui allie confort, style et accessibilité, avec une ambition bien plus grande que le vêtement.",
    "Nous voulons accompagner chaque femme dans son évolution, lui permettre de reprendre confiance et surtout lui rappeler qu’elle n’a rien à prouver.",
  ],
  quote: "Chez EVOLYKA, tu n’as pas besoin de changer pour commencer. Tu as simplement le droit d’être toi, d’évoluer à ton rythme et de te sentir bien.",
  afterQuote: [
    "Parce que chaque femme a son histoire, son corps et son propre chemin.",
    "EVOLYKA, c’est bien plus qu’une marque. C’est une invitation à se choisir, à s’aimer et à évoluer.",
  ],
  closing: "Nous sommes une communauté.",
} as const;

export const legal = {
  line: "© EVOLYKA. Tous droits réservés.",
  // TODO: mentions légales, CGV, politique de confidentialité
} as const;

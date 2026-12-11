/**
 * Catalogue typé et isolé : remplacez ces données par
 * celles de la plateforme e-commerce (même forme) sans toucher aux composants.
 * Tous les chemins d'images sont relatifs à /public.
 */

export type CategorySlug = "brassieres" | "leggings" | "sets" | "hauts" | "shorts" | "vestes";
export type ColorId = "framboise" | "noir" | "kaki" | "ivoire" | "sauge" | "rose" | "bleu-nuit";
export type Size = "XS" | "S" | "M" | "L" | "XL";

export interface Category {
  slug: CategorySlug;
  label: string;
  image: string;
}

export interface ColorSwatch {
  id: ColorId;
  name: string;
  hex: string;
}

export interface ProductColor {
  colorId: ColorId;
  /** Première image = vignette de la carte. */
  images: string[];
  soldOut?: Size[];
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Prix TTC en euros. */
  price: number;
  badge?: "Nouveau" | "Best-seller";
  /** Date d'ajout (ISO) pour le tri par nouveautés. */
  addedAt: string;
  description: string;
  details: string[];
  colors: ProductColor[];
  sizes: Size[];
}

export const SIZES: Size[] = ["XS", "S", "M", "L", "XL"];

export const categories: Category[] = [
  { slug: "brassieres", label: "Brassières", image: "/videos/m3.mp4" },
  { slug: "leggings", label: "Leggings", image: "/photos/legging-noir.webp" },
  { slug: "sets", label: "Sets", image: "/videos/m5.mp4" },
  { slug: "hauts", label: "Hauts", image: "/videos/m1.mp4" },
  { slug: "shorts", label: "Shorts", image: "/photos/short-violet.webp" },
  { slug: "vestes", label: "Vestes", image: "/photos/veste-noir.webp" },
];

export const colorSwatches: Record<ColorId, ColorSwatch> = {
  framboise: { id: "framboise", name: "Framboise", hex: "#b3123f" },
  noir: { id: "noir", name: "Noir", hex: "#16130f" },
  kaki: { id: "kaki", name: "Kaki", hex: "#7f8a3c" },
  ivoire: { id: "ivoire", name: "Ivoire", hex: "#efe6d2" },
  sauge: { id: "sauge", name: "Sauge", hex: "#9bab8c" },
  rose: { id: "rose", name: "Rose poudré", hex: "#e8bdb7" },
  "bleu-nuit": { id: "bleu-nuit", name: "Bleu nuit", hex: "#1b2a5a" },
};

/** Vidéos de remplacement (public/videos) : à remplacer par les médias définitifs de chaque produit. */
const VIDEOS: Record<string, string[]> = {
  "clama-set": ["m4", "m1"],
  "beast-set": ["m3", "m6"],
  "venus-set": ["m1", "m2"],
  "jmo-set": ["m5", "m7"],
  "brassiere-aria": ["m3", "m6"],
  "brassiere-lyra": ["m1"],
  "legging-nova": ["m6", "m5"],
  "legging-ember": ["m4"],
  "haut-orion": ["m2"],
  "veste-pulse": ["m4"],
  "short-flow": ["m7"],
  "short-vega": ["m2"],
};
const img = (slug: string, _color: string, n: number) => {
  const list = VIDEOS[slug] ?? ["m1"];
  return `/videos/${list[(n - 1) % list.length]}.mp4`;
};

const STD_DETAILS = [
  "Coupe ajustée et confortable",
  "Logo EK sur la pièce",
  "Entretien : lavage à 30 °C, sans sèche-linge",
];

export const products: Product[] = [
  {
    slug: "clama-set",
    name: "Clama Set",
    category: "sets",
    price: 49.9,
    badge: "Nouveau",
    addedAt: "2026-11-28",
    description:
      "Un ensemble veste zippée et legging taille haute, pensé pour t’accompagner de l’échauffement à la sortie de séance.",
    details: ["Veste zippée à col montant", "Legging taille haute", ...STD_DETAILS],
    colors: (["framboise", "noir", "kaki", "ivoire"] as const).map((c) => ({
      colorId: c,
      images: [img("clama-set", c, 1), img("clama-set", c, 2)],
    })),
    sizes: SIZES,
  },
  {
    slug: "beast-set",
    name: "Beast Set",
    category: "sets",
    price: 49.9,
    badge: "Nouveau",
    addedAt: "2026-11-27",
    description: "Brassière à bretelles croisées dans le dos et legging taille haute : un ensemble qui maintient et se remarque.",
    details: ["Brassière dos croisé", "Legging taille haute", ...STD_DETAILS],
    colors: [{ colorId: "sauge", images: [img("beast-set", "sauge", 1), img("beast-set", "sauge", 2)] }],
    sizes: SIZES,
  },
  {
    slug: "venus-set",
    name: "Venus Set",
    category: "sets",
    price: 49.9,
    badge: "Nouveau",
    addedAt: "2026-11-26",
    description: "Un ensemble doux et lumineux, avec brassière à bretelles fines et legging taille haute.",
    details: ["Brassière à bretelles fines", "Legging taille haute", ...STD_DETAILS],
    colors: [{ colorId: "rose", images: [img("venus-set", "rose", 1), img("venus-set", "rose", 2)] }],
    sizes: SIZES,
  },
  {
    slug: "jmo-set",
    name: "JMO Set",
    category: "sets",
    price: 49.9,
    badge: "Best-seller",
    addedAt: "2026-11-20",
    description: "Notre best-seller : un ensemble sobre et structurant, bleu nuit ou noir, à porter en toutes occasions.",
    details: ["Haut à col montant", "Legging taille haute", ...STD_DETAILS],
    colors: [
      { colorId: "bleu-nuit", images: [img("jmo-set", "bleu-nuit", 1), img("jmo-set", "bleu-nuit", 2)] },
      { colorId: "noir", images: [img("jmo-set", "noir", 1), img("jmo-set", "noir", 2)], soldOut: ["XL"] },
    ],
    sizes: SIZES,
  },
  {
    slug: "brassiere-aria",
    name: "Brassière Aria",
    category: "brassieres",
    price: 29.9,
    addedAt: "2026-11-10",
    description: "Brassière à encolure ronde et maintien confortable, dos dégagé.",
    details: ["Encolure ronde", "Dos dégagé", ...STD_DETAILS],
    colors: [{ colorId: "sauge", images: [img("brassiere-aria", "sauge", 1), img("brassiere-aria", "sauge", 2)] }],
    sizes: SIZES,
  },
  {
    slug: "brassiere-lyra",
    name: "Brassière Lyra",
    category: "brassieres",
    price: 29.9,
    addedAt: "2026-11-08",
    description: "Brassière à bretelles fines nouées, légère et féminine.",
    details: ["Bretelles fines", ...STD_DETAILS],
    colors: [{ colorId: "rose", images: [img("brassiere-lyra", "rose", 1)] }],
    sizes: SIZES,
  },
  {
    slug: "legging-nova",
    name: "Legging Nova",
    category: "leggings",
    price: 39.9,
    addedAt: "2026-11-12",
    description: "Legging taille haute gainant, pour un confort stable pendant tout l’entraînement.",
    details: ["Taille haute", ...STD_DETAILS],
    colors: [{ colorId: "sauge", images: [img("legging-nova", "sauge", 1), img("legging-nova", "sauge", 2)] }],
    sizes: SIZES,
  },
  {
    slug: "legging-ember",
    name: "Legging Ember",
    category: "leggings",
    price: 39.9,
    addedAt: "2026-11-14",
    description: "Legging taille haute au tombé net, disponible en framboise et en noir.",
    details: ["Taille haute", ...STD_DETAILS],
    colors: [
      { colorId: "framboise", images: [img("legging-ember", "framboise", 1)] },
      { colorId: "noir", images: [img("legging-ember", "noir", 1)] },
    ],
    sizes: SIZES,
  },
  {
    slug: "haut-orion",
    name: "Haut Orion",
    category: "hauts",
    price: 34.9,
    addedAt: "2026-11-16",
    description: "Haut à manches longues et col montant, près du corps, pour les séances comme pour la ville.",
    details: ["Manches longues", "Col montant", ...STD_DETAILS],
    colors: [
      { colorId: "noir", images: [img("haut-orion", "noir", 1)] },
      { colorId: "kaki", images: [img("haut-orion", "kaki", 1)] },
    ],
    sizes: SIZES,
  },
  {
    slug: "veste-pulse",
    name: "Veste Pulse",
    category: "vestes",
    price: 54.9,
    addedAt: "2026-11-18",
    description: "Veste zippée ajustée, à enfiler avant et après l’effort.",
    details: ["Zip intégral", "Col montant", ...STD_DETAILS],
    colors: [
      { colorId: "framboise", images: [img("veste-pulse", "framboise", 1)] },
      { colorId: "ivoire", images: [img("veste-pulse", "ivoire", 1)] },
    ],
    sizes: SIZES,
  },
  {
    slug: "short-flow",
    name: "Short Flow",
    category: "shorts",
    price: 24.9,
    addedAt: "2026-11-05",
    description: "Short taille haute et ajusté, confortable du premier au dernier mouvement.",
    details: ["Taille haute", ...STD_DETAILS],
    colors: [
      { colorId: "rose", images: [img("short-flow", "rose", 1)] },
      { colorId: "sauge", images: [img("short-flow", "sauge", 1)] },
    ],
    sizes: SIZES,
  },
  {
    slug: "short-vega",
    name: "Short Vega",
    category: "shorts",
    price: 24.9,
    addedAt: "2026-11-03",
    description: "Short noir intemporel, coupe près du corps.",
    details: ["Taille haute", ...STD_DETAILS],
    colors: [{ colorId: "noir", images: [img("short-vega", "noir", 1)] }],
    sizes: SIZES,
  },
];

/** Produits mis en avant dans « Nouveautés », dans l'ordre de la maquette. */
export const newArrivalSlugs = ["clama-set", "beast-set", "venus-set", "jmo-set"] as const;

/* ---------- Accès et filtres (purs, utilisables côté serveur et client) ---------- */

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getColor = (id: ColorId) => colorSwatches[id];
export const isCategorySlug = (v: string | undefined): v is CategorySlug => !!v && categories.some((c) => c.slug === v);
export const isSize = (v: string | undefined): v is Size => !!v && (SIZES as string[]).includes(v);
export const isColorId = (v: string | undefined): v is ColorId => !!v && v in colorSwatches;

export const getNewArrivals = () =>
  newArrivalSlugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

export type SortKey = "nouveautes" | "prix-asc" | "prix-desc";
export interface ProductFilters {
  categorie?: CategorySlug;
  taille?: Size;
  couleur?: ColorId;
  tri?: SortKey;
  q?: string;
}

export function filterProducts(f: ProductFilters): Product[] {
  const q = f.q ? normalize(f.q) : "";
  const list = products.filter((p) => {
    if (f.categorie && p.category !== f.categorie) return false;
    if (f.taille && !p.sizes.includes(f.taille)) return false;
    if (f.couleur && !p.colors.some((c) => c.colorId === f.couleur)) return false;
    if (q) {
      const hay = normalize(
        [p.name, getCategory(p.category)?.label ?? "", ...p.colors.map((c) => getColor(c.colorId).name)].join(" "),
      );
      if (!q.split(/\s+/).every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  const sort = f.tri ?? "nouveautes";
  return [...list].sort((a, b) => {
    if (sort === "prix-asc") return a.price - b.price || a.name.localeCompare(b.name, "fr");
    if (sort === "prix-desc") return b.price - a.price || a.name.localeCompare(b.name, "fr");
    return b.addedAt.localeCompare(a.addedAt);
  });
}

export const productImage = (p: Product, colorId?: ColorId) => {
  const c = p.colors.find((x) => x.colorId === colorId) ?? p.colors[0];
  return c?.images[0] ?? "";
};

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/shop/BackLink";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { getCategory, getProduct, isColorId, products } from "@/data/catalog";

type Params = Promise<{ slug: string }>;
type SP = Promise<Record<string, string | string[] | undefined>>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const sp = await searchParams;
  const requested = Array.isArray(sp.couleur) ? sp.couleur[0] : sp.couleur;
  const initialColor = isColorId(requested) && product.colors.some((c) => c.colorId === requested) ? requested : product.colors[0]!.colorId;
  const category = getCategory(product.category);
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  return (
    <div className="wrap pb-12 pt-5 lg:pt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Fil d’Ariane" className="text-sm text-muted">
          <Link href="/" className="hover:text-fg">
            Accueil
          </Link>{" "}
          /{" "}
          <Link href="/collection" className="hover:text-fg">
            Collection
          </Link>{" "}
          /{" "}
          <Link href={`/collection?categorie=${product.category}`} className="hover:text-fg">
            {category?.label}
          </Link>{" "}
          / <span className="text-fg">{product.name}</span>
        </nav>
        <BackLink href={`/collection?categorie=${product.category}`}>← Retour à la collection</BackLink>
      </div>

      <ProductPurchase product={product} initialColor={initialColor} />

      <section aria-labelledby="related" className="mt-16">
        <h2 id="related" className="font-title mb-5 text-[clamp(1.8rem,3vw,2.4rem)]">
          Vous aimerez aussi
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {related.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

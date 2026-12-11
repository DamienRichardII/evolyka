import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="text-xs tracking-[0.34em] text-muted">ERREUR 404</p>
      <h1 className="font-title text-brand-grad mt-3 text-[clamp(2.6rem,6vw,4.5rem)] leading-none">Page introuvable</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/collection" className="btn btn-primary mt-8">
        Retour à la collection
      </Link>
    </div>
  );
}

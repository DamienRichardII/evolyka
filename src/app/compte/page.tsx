import type { Metadata } from "next";
import { AccountFavorites } from "@/components/shop/AccountFavorites";

export const metadata: Metadata = { title: "Mon compte" };

export default function AccountPage() {
  return (
    <div className="wrap py-10 lg:py-14">
      <h1 className="font-title text-brand-grad text-[clamp(2.4rem,4.5vw,3.6rem)] leading-none">Mon espace</h1>
      <p className="mt-4 max-w-xl text-muted">
        La connexion et les commandes seront disponibles avec la plateforme e-commerce. En attendant, vos favoris et votre panier sont conservés sur cet appareil.
      </p>
      <AccountFavorites />
    </div>
  );
}

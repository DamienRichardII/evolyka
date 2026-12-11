import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { SearchDialog } from "@/components/shop/SearchDialog";
import { QuickAddDialog } from "@/components/shop/QuickAddDialog";
import { themeInitScript } from "@/components/ThemeToggle";

const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "EVOLYKA | Sportswear pour femmes", template: "%s | EVOLYKA" },
  description: "EVOLYKA, sportswear pour femmes : ensembles, brassières, leggings et vestes pensés pour le confort et la confiance.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0a09" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ShopProvider>
          <a
            href="#contenu"
            className="sr-only z-50 rounded bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
          >
            Aller au contenu
          </a>
          <SiteHeader />
          <main id="contenu">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <SearchDialog />
          <QuickAddDialog />
        </ShopProvider>
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/** Retourne à la collection en restaurant les filtres (historique) quand on en vient. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
      onClick={(e) => {
        if (document.referrer.startsWith(`${location.origin}/collection`)) {
          e.preventDefault();
          router.back();
        }
      }}
    >
      {children}
    </Link>
  );
}

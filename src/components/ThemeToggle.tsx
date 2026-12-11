"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "./icons";

const KEY = "evolyka.theme";

function apply(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  // Suit la préférence système tant qu'aucun choix manuel n'a été fait.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {
        /* ignore */
      }
      apply(mq.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label="Basculer entre le mode clair et le mode nuit"
      title="Mode clair / nuit"
      onClick={() => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        apply(next);
        try {
          localStorage.setItem(KEY, next);
        } catch {
          /* ignore */
        }
      }}
    >
      <MoonIcon className="theme-icon-moon h-[19px] w-[19px]" />
      <SunIcon className="theme-icon-sun h-[19px] w-[19px]" />
    </button>
  );
}

/** Appliqué avant le premier rendu visible : évite tout flash de couleur. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})();`;

"use client";

import { useEffect, useRef } from "react";

/**
 * Média d'illustration (vidéo muette en boucle). Se lit uniquement lorsqu'il est visible,
 * reste sur sa première image si l'utilisateur préfère réduire les animations.
 * Se place dans un parent `relative` : il le remplit.
 */
export function Media({
  src,
  label = "",
  className = "",
  priority = false,
}: {
  src: string;
  label?: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) void v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={`${src}#t=0.1`}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={priority ? "auto" : "metadata"}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

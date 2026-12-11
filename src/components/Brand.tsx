import Image from "next/image";

/** Signature horizontale compacte (monogramme + lettrage fournis), pour le header. */
export function BrandSignature({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center ${compact ? "gap-2" : "gap-2.5"} ${className}`}>
      <Image
        src="/brand/monogram.png"
        alt=""
        width={900}
        height={573}
        priority
        className={compact ? "h-[28px] w-auto" : "h-[34px] w-auto lg:h-[38px]"}
      />
      <Image
        src="/brand/wordmark.png"
        alt=""
        width={1400}
        height={176}
        priority
        className={compact ? "h-[15px] w-auto" : "h-[17px] w-auto lg:h-[20px]"}
      />
      <span className="sr-only">EVOLYKA</span>
    </span>
  );
}

/** Logo vertical complet (hero). */
export function BrandLogoVertical({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo-vertical.png"
      alt="EVOLYKA"
      width={1600}
      height={835}
      priority={priority}
      className={className}
    />
  );
}

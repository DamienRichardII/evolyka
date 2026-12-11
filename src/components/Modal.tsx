"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Variant = "drawer-right" | "drawer-left" | "center" | "top-sheet";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  variant: Variant;
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Dialogue natif <dialog> : piège le focus, se ferme avec Échap et rend le
 * focus au déclencheur. Un clic sur le fond ferme également le dialogue.
 */
export function Modal({ open, onClose, variant, label, children, className = "" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`modal ${variant} ${variant === "center" ? "sheet-mobile" : ""} ${className}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open ? children : null}
    </dialog>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

interface LogoSlotProps {
  className?: string;
}

/**
 * Clean, fixed-size empty logo slot.
 * Swap this single component when the final Orbit brand mark is ready.
 */
export default function LogoSlot({ className }: LogoSlotProps) {
  return (
    <span
      aria-label="Orbit logo slot"
      data-slot="orbit-logo"
      className={cn(
        "inline-flex h-7 w-[104px] sm:h-8 sm:w-[120px] shrink-0 items-center justify-center border border-dashed border-[var(--line-16)] bg-transparent font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-40)] select-none",
        className
      )}
    >
      [ LOGO ]
    </span>
  );
}

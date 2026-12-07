"use client";

import React, { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface BrokenGlyphProps {
  /** Character shown when patched (default "E") */
  resolvedChar?: string;
  /** Interactive hover/focus patch preview */
  interactive?: boolean;
  /** Force fixed state (used in LOOP chapter when patched) */
  fixed?: boolean;
  className?: string;
}

/**
 * Protagonist character ("") representing an unlinked error/signal.
 * Animates between --signal (#FF3B1D) corrupted state and --fg resolved state.
 */
export default function BrokenGlyph({
  resolvedChar = "E",
  interactive = true,
  fixed = false,
  className,
}: BrokenGlyphProps) {
  const [hovered, setHovered] = useState(false);
  const isPatched = fixed || hovered;

  const glyphNode = (
    <span
      onMouseEnter={interactive ? () => setHovered(true) : undefined}
      onMouseLeave={interactive ? () => setHovered(false) : undefined}
      onFocus={interactive ? () => setHovered(true) : undefined}
      onBlur={interactive ? () => setHovered(false) : undefined}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? "button" : undefined}
      aria-label={
        interactive
          ? isPatched
            ? `Patched character ${resolvedChar}`
            : "Unresolved broken glyph — hover or scroll to trace and fix"
          : undefined
      }
      className={cn(
        "relative inline-flex items-baseline justify-center transition-all duration-300 select-none focus-visible:outline-2 focus-visible:outline-[var(--signal)]",
        !isPatched && "text-[var(--signal)] animate-glyph-jitter",
        isPatched && "text-[var(--fg)]",
        interactive && "cursor-pointer",
        className
      )}
      style={{
        fontVariationSettings: isPatched
          ? '"wdth" 135, "wght" 800'
          : '"wdth" 90, "wght" 700',
      }}
    >
      {isPatched ? resolvedChar : ""}
    </span>
  );

  if (!interactive) {
    return glyphNode;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{glyphNode}</TooltipTrigger>
      <TooltipContent side="top">
        {isPatched
          ? `PATCHED [U+FFFD → ${resolvedChar}]`
          : "SIGNAL CORRUPTED [U+FFFD] — SCROLL TO TRACE"}
      </TooltipContent>
    </Tooltip>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

export type GlyphName =
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-down"
  | "close"
  | "menu"
  | "plus"
  | "minus"
  | "copy"
  | "check"
  | "mail"
  | "corrupt"
  | "trace"
  | "tunnel"
  | "terminal";

interface GlyphProps {
  name: GlyphName;
  className?: string;
  title?: string;
}

/**
 * Custom 16x16 pixel/typographic SVG icon system.
 * Zero Lucide or stock icon packs.
 */
export default function Glyph({ name, className, title }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      shapeRendering="crispEdges"
      className={cn("inline-block shrink-0", className)}
    >
      {title && <title>{title}</title>}

      {name === "arrow-right" && (
        <path
          d="M2 8H13M10 4L14 8L10 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}

      {name === "arrow-up-right" && (
        <path
          d="M4 12L12 4M6 4H12V10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}

      {name === "arrow-down" && (
        <path
          d="M8 2V13M4 10L8 14L12 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}

      {name === "close" && (
        <path
          d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}

      {name === "menu" && (
        <>
          <rect x="2" y="4" width="12" height="1.5" fill="currentColor" />
          <rect x="2" y="7.5" width="9" height="1.5" fill="currentColor" />
          <rect x="2" y="11" width="12" height="1.5" fill="currentColor" />
        </>
      )}

      {name === "plus" && (
        <>
          <rect x="7.25" y="2.5" width="1.5" height="11" fill="currentColor" />
          <rect x="2.5" y="7.25" width="11" height="1.5" fill="currentColor" />
        </>
      )}

      {name === "minus" && (
        <rect x="2.5" y="7.25" width="11" height="1.5" fill="currentColor" />
      )}

      {name === "copy" && (
        <>
          <rect
            x="5.5"
            y="5.5"
            width="8"
            height="8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10.5 3.5H3.5V10.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </>
      )}

      {name === "check" && (
        <path
          d="M2.5 8.5L6 12L13.5 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}

      {name === "mail" && (
        <>
          <rect
            x="1.75"
            y="3.25"
            width="12.5"
            height="9.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M2 4L8 9L14 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </>
      )}

      {name === "corrupt" && (
        <>
          <path
            d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect x="7" y="4.5" width="2" height="4.5" fill="currentColor" />
          <rect x="7" y="10.2" width="2" height="1.8" fill="currentColor" />
        </>
      )}

      {name === "trace" && (
        <>
          <path
            d="M5 2.5H2.5V13.5H5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M11 2.5H13.5V13.5H11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <rect x="5.5" y="5.5" width="5" height="1.5" fill="currentColor" />
          <rect x="5.5" y="9" width="3.5" height="1.5" fill="currentColor" />
        </>
      )}

      {name === "tunnel" && (
        <>
          <path
            d="M2 4H6V12H2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M14 4H10V12H14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <rect x="4" y="7.25" width="8" height="1.5" fill="currentColor" />
        </>
      )}

      {name === "terminal" && (
        <>
          <rect
            x="1.75"
            y="2.75"
            width="12.5"
            height="10.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 6L7 8L4.5 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <rect x="8.5" y="9.5" width="3.5" height="1.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

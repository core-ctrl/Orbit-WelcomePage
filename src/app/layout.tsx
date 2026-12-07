import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  metadataBase: new URL("https://theorbit.in"),
  title: {
    default: "Orbit — Software Ecosystem",
    template: "%s — Orbit",
  },
  description:
    "Orbit builds independent products for film discovery, observability, human-gated mail, and local cloud deployment, with people in control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
    >
      <head>
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=rosaline@400&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&display=swap" />
      </head>
      <body className="min-h-screen bg-[var(--ink)] text-[var(--paper)] font-display antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[var(--signal)] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--paper)]"
        >
          Skip to main content
        </a>
        <TooltipProvider delayDuration={180}>
          <SiteShell>{children}</SiteShell>
        </TooltipProvider>
      </body>
    </html>
  );
}

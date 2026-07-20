import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";

export const metadata: Metadata = {
  title: "ORBIT |  Software Ecosystem",
  description: "Navigate the digital surface and explore the ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${GeistSans.variable} ${GeistMono.variable} min-h-screen flex flex-col bg-background text-foreground antialiased font-sans`}>
        <div aria-hidden="true" className="bg-space-dust pointer-events-none absolute inset-0 -z-10 min-h-full"></div>
        {children}
      </body>
    </html>
  );
}

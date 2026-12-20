import "server-only";

import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import type { Metadata, Viewport } from "next";

import SiteFooter from "./components/site-footer";
import StickyNav from "./sticky-nav";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Philipp Page",
  description:
    "Senior AI Engineer at AWS in Zürich. I build and run AI agents in production, with a focus on software engineering, security and reliability.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only z-[60] bg-black px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <StickyNav />
        <main id="main" tabIndex={-1} className="flex min-h-screen flex-col">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

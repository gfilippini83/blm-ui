import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { ConsultationBand } from "@/components/ConsultationBand";
import { MobileCta } from "@/components/MobileCta";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { home, site } from "@/content/site";
import "./globals.css";

// EB Garamond only (guide §10): 400/500/600, 700 for large figures, plus italics.
const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Financial management, capital and advice`, template: `%s · ${site.name}` },
  description: home.description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${home.headline.text} ${home.headline.em}`,
    description: home.summary,
  },
  twitter: { card: "summary", title: site.name, description: home.summary },
  // Stamped at build time by scripts/deploy.sh so a deploy can verify what's live.
  other: { "site-release": process.env.SITE_RELEASE ?? "local" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${garamond.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-2">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <ConsultationBand />
        <SiteFooter />
        <MobileCta />
      </body>
    </html>
  );
}

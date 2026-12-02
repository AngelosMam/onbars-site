import { Geist, Geist_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { APP_STORE_URL, CONTACT_EMAIL, INSTAGRAM_URL, PLAY_STORE_URL, SITE_URL } from "../links";
import { OG_IMAGE } from "../i18n";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Geist has no Greek letters, so the Greek pages fall back to Inter for them.
const greek = Inter({
  variable: "--font-greek",
  subsets: ["greek"],
  preload: false,
});

// Tells Google who OnBars is: the official site, logo and profiles.
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "OnBars",
    url: SITE_URL,
    logo: `${SITE_URL}/onbars-logo.png`,
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL, APP_STORE_URL, PLAY_STORE_URL],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "OnBars",
    alternateName: ["OnBars App", "onbarsapp"],
    url: SITE_URL,
    inLanguage: ["en", "el"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

// Shared metadata for both languages; each layout adds its own title and description.
export function rootMetadata({ title, description, locale, path }) {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: "%s | OnBars" },
    description,
    applicationName: "OnBars",
    verification: { google: "AStedZRoOTjpqeCBAnMt7n43FTcPzDLhSmmZQ06YTBg" },
    // Smart App Banner: Safari on iPhone shows a bar with "Get" / "Open" for the app.
    itunes: { appId: "6772950325" },
    openGraph: { type: "website", url: path, siteName: "OnBars", locale, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export const viewport = {
  themeColor: "#050505",
};

// The <html> and <body> of every page.
export default function RootDocument({ lang, children }) {
  const fonts = [geistSans.variable, geistMono.variable, lang === "el" ? greek.variable : ""].join(" ");
  return (
    <html lang={lang}>
      <body className={`${fonts} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {children}
        {/* Cookieless visitor stats and page speed, shown in the Vercel dashboard. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

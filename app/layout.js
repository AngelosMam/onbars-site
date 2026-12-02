import { Geist, Geist_Mono } from "next/font/google";
import { APP_STORE_URL, CONTACT_EMAIL, INSTAGRAM_URL, PLAY_STORE_URL, SITE_URL } from "./links";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "OnBars | Gamified Calisthenics App";
const description =
  "Discover calisthenics parks, track your workouts, and compete with other athletes by spreading your Aura across the map.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | OnBars" },
  description,
  keywords: ["calisthenics", "street workout", "calisthenics parks", "workout tracker", "pull up bars", "OnBars"],
  applicationName: "OnBars",
  verification: { google: "AStedZRoOTjpqeCBAnMt7n43FTcPzDLhSmmZQ06YTBg" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "OnBars",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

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
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export const viewport = {
  themeColor: "#050505",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {children}
      </body>
    </html>
  );
}

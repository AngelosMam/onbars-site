import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "./links";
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
  title,
  description,
  keywords: ["calisthenics", "street workout", "calisthenics parks", "workout tracker", "pull up bars", "OnBars"],
  alternates: { canonical: "/" },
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

export const viewport = {
  themeColor: "#050505",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}

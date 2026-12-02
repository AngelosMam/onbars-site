// Languages of the site. English lives at the root ("/features"),
// Greek under "/el" ("/el/features").
export const LANGS = ["en", "el"];

// Pages that exist in both languages. Privacy and terms are English only.
export const TRANSLATED_PATHS = ["/", "/features", "/parks", "/greece", "/auras", "/faq", "/contact"];

// "/features" -> "/el/features", "/#download" -> "/el#download", "/" -> "/el".
export function localePath(lang, path) {
  if (lang !== "el") return path;
  if (path === "/") return "/el";
  if (path.startsWith("/#")) return `/el${path.slice(1)}`;
  return `/el${path}`;
}

// Canonical and hreflang links for a page that exists in both languages.
export function pageAlternates(lang, path) {
  return {
    canonical: localePath(lang, path),
    languages: { en: path, el: localePath("el", path), "x-default": path },
  };
}

// Image shown when a page is shared (public/og-image.png, 1200x630).
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "OnBars — Train on bars. Own the bars." };

// Title, description, canonical/hreflang and share preview for a translated page.
export function pageMetadata(lang, path, title, description) {
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(lang, path),
    openGraph: {
      type: "website",
      siteName: "OnBars",
      locale: lang === "el" ? "el_GR" : "en_US",
      url: localePath(lang, path),
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

// Short interface texts shared by every page.
export const UI = {
  en: {
    nav: [
      { path: "/features", label: "Features" },
      { path: "/parks", label: "Parks" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "FAQ" },
    ],
    footer: [
      { path: "/features", label: "Features" },
      { path: "/parks", label: "Parks" },
      { path: "/greece", label: "Greece" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "FAQ" },
      { path: "/privacy", label: "Privacy" },
      { path: "/terms", label: "Terms" },
      { path: "/contact", label: "Contact" },
    ],
    download: "Download",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    instagram: "OnBars on Instagram",
    switchLang: { label: "ΕΛ", title: "Ελληνικά" },
    ctaTitle: "Your park is waiting.",
    ctaText: "Find local calisthenics spots, track your workouts, level up your Aura and claim your local bars.",
    founders: "First 1,000 athletes become Founders: 1 year of Premium, free.",
    qrAlt: "QR code to download OnBars",
    qrTitle: "Scan to download",
    qrText: "Point your phone’s camera here. It opens the App Store or Google Play.",
    moreAbout: "More about OnBars",
    morePages: [
      { path: "/features", label: "Features" },
      { path: "/parks", label: "Parks" },
      { path: "/greece", label: "Greece" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "FAQ" },
    ],
    watchFull: "Watch full video",
  },
  el: {
    nav: [
      { path: "/features", label: "Λειτουργίες" },
      { path: "/parks", label: "Πάρκα" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "FAQ" },
    ],
    footer: [
      { path: "/features", label: "Λειτουργίες" },
      { path: "/parks", label: "Πάρκα" },
      { path: "/greece", label: "Ελλάδα" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "Συχνές ερωτήσεις" },
      { path: "/privacy", label: "Privacy" },
      { path: "/terms", label: "Terms" },
      { path: "/contact", label: "Επικοινωνία" },
    ],
    download: "Κατέβασέ το",
    openMenu: "Άνοιγμα μενού",
    closeMenu: "Κλείσιμο μενού",
    instagram: "Το OnBars στο Instagram",
    switchLang: { label: "EN", title: "English" },
    ctaTitle: "Το πάρκο σε περιμένει.",
    ctaText:
      "Βρες πάρκα καλλισθενικής κοντά σου, κατέγραψε τις προπονήσεις σου, ανέβασε την Aura σου και κατάκτησε τα μονόζυγα της γειτονιάς σου.",
    founders: "Οι πρώτοι 1.000 αθλητές γίνονται Founders: 1 χρόνος Premium δώρο.",
    qrAlt: "QR code για να κατεβάσεις το OnBars",
    qrTitle: "Σκάναρε για να το κατεβάσεις",
    qrText: "Στρέψε εδώ την κάμερα του κινητού σου. Ανοίγει το App Store ή το Google Play.",
    moreAbout: "Μάθε περισσότερα για το OnBars",
    morePages: [
      { path: "/features", label: "Λειτουργίες" },
      { path: "/parks", label: "Πάρκα" },
      { path: "/greece", label: "Ελλάδα" },
      { path: "/auras", label: "Auras" },
      { path: "/faq", label: "Συχνές ερωτήσεις" },
    ],
    watchFull: "Δες όλο το βίντεο",
  },
};

import RootDocument, { rootMetadata } from "../components/RootDocument";

export { viewport } from "../components/RootDocument";

export const metadata = {
  ...rootMetadata({
    title: "OnBars | Εφαρμογή calisthenics και street workout",
    description:
      "Βρες πάρκα καλλισθενικής κοντά σου, κατέγραψε τις προπονήσεις σου και κατάκτησε τα μονόζυγα της πόλης σου με την Aura σου. Δωρεάν για iPhone και Android.",
    locale: "el_GR",
    path: "/el",
  }),
  keywords: [
    "calisthenics",
    "street workout",
    "πάρκα καλλισθενικής",
    "καλλισθενική",
    "μονόζυγο",
    "δίζυγο",
    "γυμναστική στο πάρκο",
    "εφαρμογή calisthenics",
    "OnBars",
  ],
};

export default function GreekLayout({ children }) {
  return <RootDocument lang="el">{children}</RootDocument>;
}

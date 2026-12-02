import RootDocument, { rootMetadata } from "../components/RootDocument";

export { viewport } from "../components/RootDocument";

export const metadata = {
  ...rootMetadata({
    title: "OnBars | Gamified Calisthenics App",
    description:
      "Discover calisthenics parks, track your workouts, and compete with other athletes by spreading your Aura across the map.",
    locale: "en_US",
    path: "/",
  }),
  keywords: ["calisthenics", "street workout", "calisthenics parks", "workout tracker", "pull up bars", "OnBars"],
};

export default function EnglishLayout({ children }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}

import { SITE_URL } from "./links";
import { TRANSLATED_PATHS, localePath } from "./i18n";

const PRIORITY = {
  "/": 1,
  "/features": 0.9,
  "/parks": 0.9,
  "/greece": 0.8,
  "/auras": 0.8,
  "/faq": 0.8,
  "/contact": 0.5,
};

const url = (path) => `${SITE_URL}${path === "/" ? "" : path}`;

export default function sitemap() {
  const lastModified = new Date();

  // Every translated page, in English and Greek, each pointing to both versions.
  const translated = TRANSLATED_PATHS.flatMap((path) => {
    const languages = { en: url(path), el: url(localePath("el", path)), "x-default": url(path) };
    return ["en", "el"].map((lang) => ({
      url: url(localePath(lang, path)),
      lastModified,
      changeFrequency: "monthly",
      priority: PRIORITY[path],
      alternates: { languages },
    }));
  });

  const englishOnly = ["/privacy", "/terms"].map((path) => ({
    url: url(path),
    lastModified,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...translated, ...englishOnly];
}

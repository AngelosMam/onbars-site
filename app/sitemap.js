import { SITE_URL } from "./links";

const PAGES = [
  { path: "", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/parks", priority: 0.9 },
  { path: "/greece", priority: 0.8 },
  { path: "/auras", priority: 0.8 },
  { path: "/faq", priority: 0.8 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap() {
  return PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}

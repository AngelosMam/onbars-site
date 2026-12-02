import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "./icons";
import { INSTAGRAM_URL } from "../links";
import { UI, localePath } from "../i18n";

export default function Footer({ lang = "en" }) {
  // Privacy and terms exist only in English.
  const links = UI[lang].footer.map((l) => ({
    href: ["/privacy", "/terms"].includes(l.path) ? l.path : localePath(lang, l.path),
    label: l.label,
  }));
  return (
    <footer className="border-t border-white/5 px-5 md:px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <Image src="/onbars-logo.png" alt="" width={24} height={24} />
          © {new Date().getFullYear()} OnBars. <span className="text-aura font-medium">Spread your Aura.</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <InstagramIcon /> Instagram
          </a>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

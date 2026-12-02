"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import SoundToggle from "./SoundToggle";
import { InstagramIcon } from "./icons";
import { INSTAGRAM_URL } from "../links";
import { TRANSLATED_PATHS, UI, localePath } from "../i18n";

// The same page in the other language, or its home page if there is no translation.
function otherLangHref(lang, pathname) {
  const path = lang === "el" ? pathname.replace(/^\/el/, "") || "/" : pathname;
  const target = TRANSLATED_PATHS.includes(path) ? path : "/";
  return lang === "el" ? target : localePath("el", target);
}

export default function Navbar({ lang = "en" }) {
  const t = UI[lang];
  const LINKS = t.nav.map((l) => ({ href: localePath(lang, l.path), label: l.label }));
  const download = { href: localePath(lang, "/#download"), label: t.download };
  const pathname = usePathname();
  const langSwitch = (
    <Link
      href={otherLangHref(lang, pathname)}
      hrefLang={lang === "el" ? "en" : "el"}
      title={t.switchLang.title}
      className="grid place-items-center h-9 min-w-9 rounded-full border border-white/10 px-2.5 text-xs font-semibold text-zinc-300 transition hover:border-white/30 hover:text-white active:scale-95"
    >
      {t.switchLang.label}
    </Link>
  );
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-black/70 backdrop-blur-xl border-b border-white/5" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-6 h-16">
        <Link href={localePath(lang, "/#top")} className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
          <Image src="/onbars-logo.png" width={30} height={30} alt="" priority />
          OnBars
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.instagram}
              className="hover:text-white transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>

          {langSwitch}

          <SoundToggle />

          <Link
            href={download.href}
            className="hidden sm:inline-flex rounded-full bg-white text-black text-sm font-semibold px-4 py-2 hover:bg-zinc-200 transition active:scale-95"
          >
            {download.label}
          </Link>

          <button
            type="button"
            className="md:hidden grid place-items-center size-10 text-zinc-300 hover:text-white transition active:scale-90"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/5"
          >
            <div className="flex flex-col px-5 py-4 gap-1 text-base text-zinc-300">
              {[...LINKS, download].map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 hover:text-white">
                  {l.label}
                </Link>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-3 mt-2 border-t border-white/5 hover:text-white"
              >
                <InstagramIcon /> Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import SoundToggle from "./SoundToggle";
import { InstagramIcon } from "./icons";
import { INSTAGRAM_URL } from "../links";

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/parks", label: "Parks" },
  { href: "/auras", label: "Auras" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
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
        <Link href="/#top" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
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
              aria-label="OnBars on Instagram"
              className="hover:text-white transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>

          <SoundToggle />

          <Link
            href="/#download"
            className="hidden sm:inline-flex rounded-full bg-white text-black text-sm font-semibold px-4 py-2 hover:bg-zinc-200 transition active:scale-95"
          >
            Download
          </Link>

          <button
            type="button"
            className="md:hidden grid place-items-center size-10 text-zinc-300 hover:text-white transition active:scale-90"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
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
              {[...LINKS, { href: "/#download", label: "Download" }].map((l) => (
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

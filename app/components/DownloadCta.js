import Image from "next/image";
import Reveal from "./Reveal";
import StoreBadges from "./StoreBadges";
import { UI } from "../i18n";

// Download box with store badges, plus a QR code on desktop.
export default function DownloadCta({ lang = "en", title, children }) {
  const t = UI[lang];
  return (
    <section id="download" className="scroll-mt-20 max-w-5xl mx-auto px-5 md:px-6 pb-24 md:pb-32">
      <Reveal>
        <div className="bg-aura rounded-[2.5rem] p-px">
          <div className="relative overflow-hidden rounded-[calc(2.5rem-1px)] bg-zinc-950 px-6 py-14 md:p-16 text-center">
            <div aria-hidden className="absolute -top-24 left-1/2 -translate-x-1/2 size-72 rounded-full bg-phantom/30 blur-[100px]" />
            <Image src="/onbars-logo.png" alt="" width={72} height={72} className="relative mx-auto mb-8" />
            <h2 className="relative text-4xl md:text-6xl font-black tracking-tighter text-balance">{title ?? t.ctaTitle}</h2>
            <p className="relative text-zinc-400 max-w-xl mx-auto mt-5 mb-10 md:text-lg text-pretty">
              {children ?? t.ctaText}
            </p>
            <p className="relative mx-auto -mt-4 mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 text-pretty">
              <span aria-hidden>🏆</span>
              {t.founders}
            </p>
            <StoreBadges className="relative justify-center" />
            <div className="relative hidden md:flex items-center justify-center gap-5 mt-10 pt-10 border-t border-white/5">
              <Image
                src="/onbars-qr.png"
                alt={t.qrAlt}
                width={112}
                height={112}
                className="rounded-2xl bg-white p-1.5"
              />
              <div className="text-left">
                <p className="font-semibold">{t.qrTitle}</p>
                <p className="text-sm text-zinc-400 mt-1 max-w-[14rem]">
                  {t.qrText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

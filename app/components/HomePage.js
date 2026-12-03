import Image from "next/image";
import Link from "next/link";
import PageShell from "./PageShell";
import Reveal from "./Reveal";
import Gallery from "./Gallery";
import StoreBadges from "./StoreBadges";
import DownloadCta from "./DownloadCta";
import AppVideo from "./AppVideo";
import { ChartIcon, FlameIcon, MapPinIcon, UsersIcon } from "./icons";
import { APP_STORE_URL, INSTAGRAM_URL, PLAY_STORE_URL, SITE_URL } from "../links";
import { UI, localePath } from "../i18n";

const AURA = {
  phoenix: "#fb406c",
  poseidon: "#009bd4",
  phantom: "#6c40fb",
  primal: "#22c55e",
};

const FEATURE_STYLE = [
  { icon: MapPinIcon, color: AURA.poseidon },
  { icon: ChartIcon, color: AURA.primal },
  { icon: FlameIcon, color: AURA.phantom },
  { icon: UsersIcon, color: AURA.phoenix },
];

// Aura names and taglines are the same in every language, as in the app.
const AURAS = [
  { src: "/PHOENIX.png", title: "PHOENIX", text: "Overwhelming Passion & Relentless Drive", glow: AURA.phoenix },
  { src: "/POSEIDON.png", title: "POSEIDON", text: "Unmatched Endurance & Deep Strength", glow: AURA.poseidon },
  { src: "/PHANTOM.png", title: "PHANTOM", text: "Silent Work & Superior Skill", glow: AURA.phantom },
  { src: "/PRIMAL.png", title: "PRIMAL", text: "Solid Discipline & Pure Instinct", glow: AURA.primal },
].map((a) => ({
  src: a.src,
  alt: `${a.title} Aura — ${a.text}`,
  width: 1080,
  height: 1920,
  glow: a.glow,
  caption: { title: a.title, text: a.text },
}));

function MoreLink({ href, children }) {
  return (
    <Reveal className="mt-10 text-center">
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white active:scale-95"
      >
        {children} <span aria-hidden>→</span>
      </Link>
    </Reveal>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">{title}</h2>
      {children && <p className="text-zinc-400 text-lg mt-5 text-pretty">{children}</p>}
    </Reveal>
  );
}

// App screenshots in the "Built for the bars" gallery, in order.
const SCREEN_SRCS = [1, 2, 3, 4, 5, 6, 7].map((n) => `/screen${n}.png`).concat("/app/home-feed.jpg");

// The home page design. Each language passes its own texts as `c`
// (see app/(en)/page.js and app/(el)/el/page.js).
export default function HomePage({ lang, c }) {
  const screens = c.screenAlts.map((alt, i) => ({
    alt,
    src: SCREEN_SRCS[i],
    width: 720,
    height: 1309,
    glow: Object.values(AURA)[i % 4],
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "OnBars",
    operatingSystem: "iOS, Android",
    applicationCategory: "HealthApplication",
    inLanguage: lang,
    description: c.appDescription,
    url: SITE_URL + (lang === "el" ? "/el" : ""),
    image: `${SITE_URL}/onbars-logo.png`,
    sameAs: [APP_STORE_URL, PLAY_STORE_URL, INSTAGRAM_URL],
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <PageShell lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-5 md:px-6 pt-28 md:pt-40 pb-16 md:pb-24 grid md:grid-cols-[1.15fr_1fr] items-center gap-12 md:gap-8">
        <div className="text-center md:text-left order-2 md:order-1">
          <Reveal intro>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
                <span className="relative size-2 rounded-full bg-green-400" />
              </span>
              {c.badge}
            </span>
          </Reveal>

          <Reveal intro delay={0.08}>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-balance">
              {c.title}
            </h1>
          </Reveal>

          <Reveal intro delay={0.16}>
            <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-xl mx-auto md:mx-0 leading-relaxed text-pretty">
              {c.intro}
            </p>
          </Reveal>

          <Reveal intro delay={0.24}>
            <StoreBadges className="mt-9 justify-center md:justify-start" />
          </Reveal>
        </div>

        <Reveal intro delay={0.1} className="order-1 md:order-2 flex justify-center">
          <div className="group relative size-56 sm:size-72 lg:size-96">
            <div className="absolute inset-[6%] opacity-50 transition-[opacity,scale] duration-700 ease-out group-hover:opacity-90 group-hover:scale-115">
              <div className="size-full rounded-full bg-[conic-gradient(from_0deg,#22c55e,#06b6d4,#7c3aed,#f43f5e,#22c55e)] blur-3xl animate-aura-spin" />
            </div>
            <Image
              src="/onbars-logo.png"
              alt={c.logoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 384px, 288px"
              className="relative object-contain transition-[translate,scale,filter] duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_24px_rgba(255,255,255,0.25)]"
            />
          </div>
        </Reveal>
      </section>

      {/* STATS */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-5 md:px-6 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {c.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="py-8 sm:py-10 text-center">
              <p className="text-4xl md:text-5xl font-black tracking-tighter">{s.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VIDEO */}
      <section id="video" className="scroll-mt-20 max-w-5xl mx-auto px-5 md:px-6 pt-24 md:pt-32 grid md:grid-cols-[1fr_auto] items-center gap-12 md:gap-20">
        <Reveal className="text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">{c.video.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">{c.video.title}</h2>
          <p className="text-zinc-400 text-lg mt-5 max-w-md mx-auto md:mx-0 text-pretty">{c.video.text}</p>
        </Reveal>
        <Reveal className="relative flex justify-center">
          <div aria-hidden className="absolute -inset-10 rounded-full bg-[conic-gradient(from_0deg,#22c55e,#06b6d4,#7c3aed,#f43f5e,#22c55e)] blur-3xl opacity-30 animate-aura-spin" />
          <AppVideo label={UI[lang].watchFull} className="relative w-60 md:w-72" />
        </Reveal>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-5 md:px-6 py-24 md:py-32">
        <SectionHeading eyebrow={c.features.eyebrow} title={c.features.title}>
          {c.features.text}
        </SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {c.features.items.map(({ title, desc }, i) => {
            const { icon: Icon, color } = FEATURE_STYLE[i];
            return (
              <Reveal key={title} delay={i * 0.08}>
                <div
                  style={{ "--c": color }}
                  className="feature-card group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--c)]"
                >
                  <div className="feature-glow absolute -top-16 -right-16 size-40 rounded-full bg-[var(--c)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="grid place-items-center size-12 rounded-2xl border border-white/10 bg-white/5"
                        style={{ color }}
                      >
                        <Icon />
                      </span>
                      <span className="font-mono text-sm text-zinc-600">0{i + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">{title}</h3>
                    <p className="text-zinc-400 leading-relaxed text-[15px]">{desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <MoreLink href={localePath(lang, "/features")}>{c.features.more}</MoreLink>
      </section>

      {/* APP PREVIEW */}
      <section id="preview" className="scroll-mt-20 px-5 md:px-6 py-24 md:py-32 bg-white/[0.015] border-y border-white/5">
        <SectionHeading eyebrow={c.preview.eyebrow} title={c.preview.title} />
        <Gallery items={screens} />
      </section>

      {/* AURA TYPES */}
      <section id="auras" className="scroll-mt-20 px-5 md:px-6 py-24 md:py-32">
        <SectionHeading eyebrow={c.auras.eyebrow} title={c.auras.title}>
          {c.auras.text}
        </SectionHeading>
        <Gallery items={AURAS} itemClassName="w-[200px] md:w-[220px]" />
        <MoreLink href={localePath(lang, "/auras")}>{c.auras.more}</MoreLink>
      </section>

      <DownloadCta lang={lang} />

      {/* ABOUT */}
      <section id="about" className="max-w-3xl mx-auto px-5 md:px-6 pb-24 md:pb-32">
        <Reveal>
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-6 text-center">
            {c.about.heading}
          </h2>
          <div className="space-y-5 text-lg text-zinc-400 leading-relaxed text-pretty [&>p:first-child]:text-zinc-300 [&_strong]:text-white [&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-white">
            {c.about.body}
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

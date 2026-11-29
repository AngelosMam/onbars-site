import Image from "next/image";
import PageShell from "./components/PageShell";
import Reveal from "./components/Reveal";
import Gallery from "./components/Gallery";
import StoreBadges from "./components/StoreBadges";
import AppVideo from "./components/AppVideo";
import { ChartIcon, FlameIcon, MapPinIcon, UsersIcon } from "./components/icons";
import { APP_STORE_URL, INSTAGRAM_URL, PLAY_STORE_URL, SITE_URL } from "./links";

export const metadata = {
  alternates: { canonical: "/" },
};

const AURA = {
  phoenix: "#fb406c",
  poseidon: "#009bd4",
  phantom: "#6c40fb",
  primal: "#22c55e",
};

const STATS = [
  { value: "65,000+", label: "Calisthenics parks on the map" },
  { value: "4", label: "Auras battling for every park" },
  { value: "iOS & Android", label: "Available now" },
];

const FEATURES = [
  {
    icon: MapPinIcon,
    title: "Find Parks",
    desc: "Explore parks on an interactive map. See each park’s Aura and who currently leads it.",
    color: AURA.poseidon,
  },
  {
    icon: ChartIcon,
    title: "Track Progress",
    desc: "Log your sets, reps and exercises while you’re training within the park’s active range.",
    color: AURA.primal,
  },
  {
    icon: FlameIcon,
    title: "Spread your Aura",
    desc: "Aura farm with your skills, become a park’s Spot King and flip its pin to your color.",
    color: AURA.phantom,
  },
  {
    icon: UsersIcon,
    title: "Bars Feed",
    desc: "Follow local athletes, posts and community events happening at the bars near you.",
    color: AURA.phoenix,
  },
];

const SCREENS = [
  { alt: "Explore the map — nearby calisthenics parks with colored Aura pins" },
  { alt: "Find the closest calisthenics park in real time, filtered by equipment or distance" },
  { alt: "Become the Aura Farmer — pick the skill you’re claiming a park with" },
  { alt: "Park page with live Park Stories and the current Spot King" },
  { alt: "Routine essentials — equipment, skills worked and activated muscles" },
  { alt: "Workout log with sets, reps and holds" },
  { alt: "Aura level-up screen" },
  { alt: "Bars Feed with posts and live Aura takeover events" },
].map((s, i) => ({
  ...s,
  src: `/screen${i + 1}.png`,
  width: 720,
  height: 1309,
  glow: Object.values(AURA)[i % 4],
}));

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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "OnBars",
  operatingSystem: "iOS, Android",
  applicationCategory: "HealthApplication",
  description:
    "Discover calisthenics parks near you, track your workouts and compete with other athletes by spreading your Aura across the map.",
  url: SITE_URL,
  image: `${SITE_URL}/onbars-logo.png`,
  sameAs: [APP_STORE_URL, PLAY_STORE_URL, INSTAGRAM_URL],
};

function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">{title}</h2>
      {children && <p className="text-zinc-400 text-lg mt-5 text-pretty">{children}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <PageShell>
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
              Now live on iOS & Android
            </span>
          </Reveal>

          <Reveal intro delay={0.08}>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-balance">
              Train on bars.
              <br />
              <span className="text-aura">Own the bars.</span>
            </h1>
          </Reveal>

          <Reveal intro delay={0.16}>
            <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-xl mx-auto md:mx-0 leading-relaxed text-pretty">
              Discover calisthenics parks near you, track your workouts and compete with other athletes by spreading
              your <span className="text-white font-semibold">Aura</span> across the map.
            </p>
          </Reveal>

          <Reveal intro delay={0.24}>
            <StoreBadges className="mt-9 justify-center md:justify-start" />
          </Reveal>
        </div>

        <Reveal intro delay={0.1} className="order-1 md:order-2 flex justify-center">
          <div className="group relative size-56 sm:size-72 lg:size-96">
            <div className="absolute inset-[6%] rounded-full bg-[conic-gradient(from_0deg,#22c55e,#06b6d4,#7c3aed,#f43f5e,#22c55e)] blur-3xl opacity-50 animate-aura-spin transition-opacity duration-500 group-hover:opacity-80" />
            <Image
              src="/onbars-logo.png"
              alt="OnBars logo"
              fill
              priority
              sizes="(min-width: 1024px) 384px, 288px"
              className="relative object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
            />
          </div>
        </Reveal>
      </section>

      {/* STATS */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-5 md:px-6 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {STATS.map((s, i) => (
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
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">See it in action</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">
            Every park has a <span className="text-aura">story.</span>
          </h2>
          <p className="text-zinc-400 text-lg mt-5 max-w-md mx-auto md:mx-0 text-pretty">
            Athletes post their sets as Park Stories, right on the map. See who owns each spot near you, then go
            take it.
          </p>
        </Reveal>
        <Reveal className="relative flex justify-center">
          <div aria-hidden className="absolute -inset-10 rounded-full bg-[conic-gradient(from_0deg,#22c55e,#06b6d4,#7c3aed,#f43f5e,#22c55e)] blur-3xl opacity-30 animate-aura-spin" />
          <AppVideo className="relative w-60 md:w-72" />
        </Reveal>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-5 md:px-6 py-24 md:py-32">
        <SectionHeading eyebrow="How it works" title="Your city is a battleground.">
          Every park on the map belongs to an Aura. Train there, log your sets and take it over.
        </SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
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
          ))}
        </div>
      </section>

      {/* APP PREVIEW */}
      <section id="preview" className="scroll-mt-20 px-5 md:px-6 py-24 md:py-32 bg-white/[0.015] border-y border-white/5">
        <SectionHeading eyebrow="The app" title="Built for the bars." />
        <Gallery items={SCREENS} />
      </section>

      {/* AURA TYPES */}
      <section id="auras" className="scroll-mt-20 px-5 md:px-6 py-24 md:py-32">
        <SectionHeading eyebrow="Aura types" title="Choose your Aura.">
          Join one of four Auras. Every park you claim turns your color on the map.
        </SectionHeading>
        <Gallery items={AURAS} itemClassName="w-[200px] md:w-[220px]" />
      </section>

      {/* DOWNLOAD CTA */}
      <section id="download" className="scroll-mt-20 max-w-5xl mx-auto px-5 md:px-6 pb-24 md:pb-32">
        <Reveal>
          <div className="bg-aura rounded-[2.5rem] p-px">
            <div className="relative overflow-hidden rounded-[calc(2.5rem-1px)] bg-zinc-950 px-6 py-14 md:p-16 text-center">
              <div aria-hidden className="absolute -top-24 left-1/2 -translate-x-1/2 size-72 rounded-full bg-phantom/30 blur-[100px]" />
              <Image src="/onbars-logo.png" alt="" width={72} height={72} className="relative mx-auto mb-8" />
              <h2 className="relative text-4xl md:text-6xl font-black tracking-tighter text-balance">
                Your park is waiting.
              </h2>
              <p className="relative text-zinc-400 max-w-xl mx-auto mt-5 mb-10 md:text-lg text-pretty">
                Find local calisthenics spots, track your workouts, level up your Aura and claim your local bars.
              </p>
              <StoreBadges className="relative justify-center" />
              <div className="relative hidden md:flex items-center justify-center gap-5 mt-10 pt-10 border-t border-white/5">
                <Image
                  src="/onbars-qr.png"
                  alt="QR code to download OnBars"
                  width={112}
                  height={112}
                  className="rounded-2xl bg-white p-1.5"
                />
                <div className="text-left">
                  <p className="font-semibold">Scan to download</p>
                  <p className="text-sm text-zinc-400 mt-1 max-w-[14rem]">
                    Point your phone’s camera here. It opens the App Store or Google Play.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-3xl mx-auto px-5 md:px-6 pb-24 md:pb-32">
        <Reveal>
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-6 text-center">About OnBars</h2>
          <div className="space-y-5 text-lg text-zinc-300 leading-relaxed text-pretty">
            <p>
              <strong className="text-white">OnBars</strong> started with a simple goal: build the ultimate calisthenics
              app for athletes training on bars around the world.
            </p>
            <p className="text-zinc-400">
              We wanted more than just a workout tracker — a platform where athletes discover calisthenics parks, track
              their progress and connect with the global calisthenics community. And it’s built to feel like a game:
              level up your Aura, claim parks and spread your color across the map.
            </p>
            <p className="text-zinc-400">
              We’ve poured our passion, time and soul into this project, and your feedback keeps shaping the future of{" "}
              <strong className="text-white">OnBars</strong>.
            </p>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

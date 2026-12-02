import Image from "next/image";
import Link from "next/link";
import InfoPage, { InfoSection } from "../components/InfoPage";
import Reveal from "../components/Reveal";

const title = "What are the OnBars Auras? Phoenix, Poseidon, Phantom & Primal";
const description =
  "The four OnBars Auras: Phoenix, Poseidon, Phantom and Primal. Pick your Aura, claim calisthenics parks with your skills and spread your color across the map.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/auras" },
  openGraph: { type: "website", siteName: "OnBars", title, description, url: "/auras" },
};

const AURAS = [
  { name: "Phoenix", src: "/app/aura-phoenix-3d.jpg", color: "#fb406c", text: "Overwhelming Passion & Relentless Drive" },
  { name: "Poseidon", src: "/app/aura-poseidon-3d.jpg", color: "#009bd4", text: "Unmatched Endurance & Deep Strength" },
  { name: "Phantom", src: "/app/aura-phantom-3d.jpg", color: "#6c40fb", text: "Silent Work & Superior Skill" },
  { name: "Primal", src: "/app/aura-primal-3d.jpg", color: "#22c55e", text: "Solid Discipline & Pure Instinct" },
];

export default function Auras() {
  return (
    <InfoPage
      path="/auras"
      eyebrow="Auras"
      title={
        <>
          One map.
          <br />
          Four <span className="text-aura">Auras.</span>
        </>
      }
      intro="In OnBars every athlete belongs to an Aura, and every calisthenics park on the map belongs to one too. Pick yours and paint your city in its color."
      cta="Choose your Aura."
    >
      <section className="max-w-5xl mx-auto px-5 md:px-6 pb-16 md:pb-24 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {AURAS.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.08}>
            <article
              style={{ "--c": a.color }}
              className="h-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/60 transition-colors duration-300 hover:border-[var(--c)]"
            >
              <Image
                src={a.src}
                alt={`${a.name} Aura — ${a.text}`}
                width={720}
                height={1280}
                sizes="(min-width: 1024px) 240px, 45vw"
                className="w-full h-auto"
              />
              <div className="p-4 md:p-5">
                <h2 className="text-lg md:text-xl font-black tracking-tight" style={{ color: a.color }}>
                  {a.name}
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400 text-pretty">{a.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <InfoSection title="How do Auras work?" color="#009bd4">
        <p>
          When you sign up for OnBars you choose one of the four Auras. Every park you claim turns your Aura’s color on the
          map, so each city becomes a battleground between Phoenix, Poseidon, Phantom and Primal.
        </p>
      </InfoSection>

      <InfoSection title="How do you claim a park?" color="#fb406c" image={{ src: "/app/aura-farming-skill.jpg", width: 720, height: 1280, alt: "OnBars app: select the skill you claim a park with" }}>
        <p>
          Go to a calisthenics park, train within its range and upload an <strong>Aura Story</strong>: a short video
          of the skill you’re claiming the park with. Once it’s verified, you become the park’s{" "}
          <strong>Aura Farmer</strong> and its pin changes to your color. Other athletes can take it from you, so keep
          training to hold it.
        </p>
      </InfoSection>

      <InfoSection reverse title="Level up your Aura" color="#6c40fb" image={{ src: "/app/aura-level.jpg", width: 720, height: 1558, alt: "OnBars Phantom Aura level 15" }}>
        <p>
          Workouts, claims and BarDuels earn you Aura, and your Aura level grows as you train. Higher levels unlock
          new skills, and holding a park makes you its <strong>Spot King</strong>, with medals on your profile and
          rewards at the end of every monthly season.
        </p>
      </InfoSection>

      <InfoSection title="Which Aura should I choose?" color="#22c55e">
        <p>
          Pick the one that sounds like you. <strong>Phoenix</strong> is passion and drive,{" "}
          <strong>Poseidon</strong> is endurance and strength, <strong>Phantom</strong> is silent work and skill,{" "}
          <strong>Primal</strong> is discipline and instinct. Then go claim your local bars.{" "}
          <Link href="/faq">More questions? Read the FAQ</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

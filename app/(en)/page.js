import Link from "next/link";
import HomePage from "../components/HomePage";
import { pageAlternates } from "../i18n";

export const metadata = {
  alternates: pageAlternates("en", "/"),
};

const content = {
  badge: "Now live on iOS & Android",
  title: (
    <>
      Train on bars.
      <br />
      Own the <span className="text-aura">bars.</span>
    </>
  ),
  intro: (
    <>
      Discover calisthenics parks near you, track your workouts and compete with other athletes by spreading your{" "}
      <span className="text-white font-semibold">Aura</span> across the map.
    </>
  ),
  appDescription:
    "Discover calisthenics parks near you, track your workouts and compete with other athletes by spreading your Aura across the map.",
  logoAlt: "OnBars logo",
  stats: [
    { value: "65,000+", label: "Calisthenics parks on the map" },
    { value: "4", label: "Auras battling for every park" },
    { value: "iOS & Android", label: "Available now" },
  ],
  video: {
    eyebrow: "See it in action",
    title: (
      <>
        Every park has a <span className="text-aura">story.</span>
      </>
    ),
    text: "Athletes post their sets as Park Stories, right on the map. See who owns each spot near you, then go take it.",
  },
  features: {
    eyebrow: "How it works",
    title: "Your city is a battleground.",
    text: "Every park on the map belongs to an Aura. Train there, log your sets and take it over.",
    items: [
      { title: "Find Parks", desc: "Explore parks on an interactive map. See each park’s Aura and who currently leads it." },
      {
        title: "Track Progress",
        desc: "Log your sets, reps and exercises while you’re training within the park’s active range.",
      },
      {
        title: "Spread your Aura",
        desc: "Aura farm with your skills, become a park’s Spot King and flip its pin to your color.",
      },
      { title: "Bars Feed", desc: "Follow local athletes, posts and community events happening at the bars near you." },
    ],
    more: "See every feature",
  },
  screenAlts: [
    "Explore the map — nearby calisthenics parks with colored Aura pins",
    "Find the closest calisthenics park in real time, filtered by equipment or distance",
    "Become the Aura Farmer — pick the skill you’re claiming a park with",
    "Park page with live Park Stories and the current Spot King",
    "Routine essentials — equipment, skills worked and activated muscles",
    "Workout log with sets, reps and holds",
    "Aura level-up screen",
    "Bars Feed with a workout post, a BarDuel result and a new Time Leader",
  ],
  preview: { eyebrow: "The app", title: "Built for the bars." },
  auras: {
    eyebrow: "Aura types",
    title: "Choose your Aura.",
    text: "Join one of four Auras. Every park you claim turns your color on the map.",
    more: "How the Auras work",
  },
  about: {
    heading: "About OnBars",
    body: (
      <>
        <p>
          <strong>OnBars</strong> started with a simple goal: build the ultimate calisthenics app for athletes training
          on bars around the world.
        </p>
        <p>
          We wanted more than just a workout tracker — a platform where athletes discover calisthenics parks, track
          their progress and connect with the global calisthenics community. And it’s built to feel like a game: level
          up your Aura, claim parks and spread your color across the map.
        </p>
        <p>
          We’ve poured our passion, time and soul into this project, and your feedback keeps shaping the future of{" "}
          <strong>OnBars</strong>.
        </p>
        <p>
          Questions? Read the <Link href="/faq">OnBars FAQ</Link> or find{" "}
          <Link href="/parks">calisthenics parks near you</Link>, starting with{" "}
          <Link href="/greece">calisthenics parks in Greece</Link>.
        </p>
      </>
    ),
  },
};

export default function Home() {
  return <HomePage lang="en" c={content} />;
}

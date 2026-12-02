import { pageMetadata } from "../../i18n";
import InfoPage from "../../components/InfoPage";
import Reveal from "../../components/Reveal";
import { CONTACT_EMAIL } from "../../links";

const title = "OnBars FAQ: questions about the calisthenics app";
const description =
  "Answers about OnBars: is it free, where to find calisthenics parks, how Auras, Spot King and BarDuels work, offline workouts and more.";

export const metadata = pageMetadata("en", "/faq", title, description);

// Plain-text answers: shown on the page and sent to Google as FAQ data.
const FAQS = [
  {
    q: "What is OnBars?",
    a: "OnBars is a gamified calisthenics and street workout app for iPhone and Android. It combines a map of 65,000+ calisthenics spots, workout logging at the park and a game where athletes claim parks for their Aura.",
  },
  {
    q: "What is calisthenics?",
    a: "Calisthenics is strength training with your own bodyweight: pull ups, dips, push ups, muscle ups and skills like the handstand, front lever or planche. Street workout is calisthenics done outdoors, on the bars of public parks, and that is exactly what OnBars is built for.",
  },
  {
    q: "Is onbarsapp.com the official OnBars website?",
    a: "Yes. onbarsapp.com is the official website of OnBars, the app on the App Store and Google Play. The download links on this site go straight to the official app.",
  },
  {
    q: "Is OnBars free?",
    a: "Yes. OnBars is free to download on the App Store and Google Play. An optional Premium upgrade unlocks extra features, and the first 1,000 athletes to complete a ranked workout get 1 year of Premium for free.",
  },
  {
    q: "How do I find calisthenics parks near me?",
    a: "Open the map in OnBars to see the calisthenics and street workout parks closest to you. You can filter by equipment, like pull up bars or dip bars, or by distance.",
  },
  {
    q: "Are all 65,000+ spots on the map confirmed?",
    a: "Not yet. Most spots are unverified and waiting for the community to confirm them. Visit a spot to add its equipment and photos, or report it if it doesn't exist, and you earn rewards in the app.",
  },
  {
    q: "What are OnBars Founders?",
    a: "The first 1,000 athletes to complete a ranked workout become OnBars Founders. They get a permanent, numbered Founder badge that can never be earned again, and 1 year of Premium for free.",
  },
  {
    q: "What are Auras?",
    a: "There are four Auras: Phoenix, Poseidon, Phantom and Primal. You choose one when you sign up, and every park you claim turns your Aura's color on the map.",
  },
  {
    q: "How do I claim a park?",
    a: "Train at the park and upload an Aura Story, a short video of the skill you claim the park with. Once it is verified, you become the park's Aura Farmer and its pin turns your color.",
  },
  {
    q: "What is a Spot King?",
    a: "Spot Kings are the athletes who hold a park: the Time Leader, who trained there the most that month, and the athlete holding its Aura. Spot Kings earn medals and rewards at the end of every monthly season.",
  },
  {
    q: "What is a BarDuel?",
    a: "A BarDuel is a one-on-one challenge. You film a skill at a park and challenge another athlete, who has to beat your clean reps or hold time. Only good form counts, and disputed duels are reviewed by a judge.",
  },
  {
    q: "Do I have to be at a park to use OnBars?",
    a: "Ranked workouts happen within a park's range. You can also train anywhere with your own routines. Those sessions are saved as unranked and don't count on any leaderboard.",
  },
  {
    q: "Does OnBars work offline?",
    a: "Yes. Workouts are saved on your phone even without a connection and sync when you are back online.",
  },
  {
    q: "A park near me is missing. Can I add it?",
    a: "Yes. You can submit a new park from the app, or add equipment and photos to an existing one.",
  },
  {
    q: "Is OnBars available outside Greece?",
    a: "Yes. OnBars started in Greece, where its first community confirms parks every week, but the app is available worldwide on the App Store and Google Play. Spots in other countries are already on the map, waiting for local athletes to confirm and claim them.",
  },
  {
    q: "Which languages is OnBars available in?",
    a: "The OnBars app is available in English, Greek and French.",
  },
  {
    q: "How can I contact the OnBars team?",
    a: `Email us at ${CONTACT_EMAIL} or send a message on Instagram at @onbarsapp.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Faq() {
  return (
    <InfoPage
      path="/faq"
      eyebrow="FAQ"
      title={
        <>
          Questions about <span className="text-aura">OnBars.</span>
        </>
      }
      intro="Everything you want to know about the calisthenics app, before you head to the bars."
      jsonLd={[faqJsonLd]}
      cta="Ready to train?"
    >
      <section className="max-w-3xl mx-auto px-5 md:px-6 pb-16 md:pb-24 space-y-3">
        {FAQS.map(({ q, a }) => (
          <Reveal key={q}>
            <details className="group rounded-2xl border border-white/10 bg-zinc-950/60 open:border-white/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 font-bold md:text-lg [&::-webkit-details-marker]:hidden">
                <h2>{q}</h2>
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 md:px-6 pb-5 md:pb-6 -mt-1 text-zinc-400 leading-relaxed text-pretty">{a}</p>
            </details>
          </Reveal>
        ))}
      </section>
    </InfoPage>
  );
}

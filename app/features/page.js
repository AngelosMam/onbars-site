import Link from "next/link";
import InfoPage, { InfoSection } from "../components/InfoPage";

const title = "OnBars features: calisthenics park map, Aura battles & BarDuels";
const description =
  "All OnBars features: a map of 65,000+ calisthenics spots, workout logging at the park, Aura Stories, Spot King, BarDuels, skill progressions and the Bars Feed.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/features" },
  openGraph: { type: "website", siteName: "OnBars", title, description, url: "/features" },
};

export default function Features() {
  return (
    <InfoPage
      path="/features"
      eyebrow="Features"
      title={
        <>
          Every feature.
          <br />
          Built for the <span className="text-aura">bars.</span>
        </>
      }
      intro="OnBars is the calisthenics and street workout app built around the bars in your city. From finding a park to owning it, this is what you get."
      cta="Try every feature, free."
    >
      <InfoSection title="Find calisthenics parks near you" color="#009bd4" image={{ src: "/app/parks-nearby.jpg", width: 720, height: 1558, alt: "OnBars app: calisthenics parks nearby, filtered by pull up bar, dip bars and push up" }}>
        <p>
          The OnBars map has more than <strong>65,000 calisthenics and street workout spots</strong> around the
          world. Filter by equipment or distance, see each park’s photos and equipment, and check which Aura owns it
          and who leads it right now.
        </p>
        <p>
          Most spots are still <strong>unverified</strong>, waiting for the community to confirm them. Visit one, add
          its equipment and photos, or report it if it doesn’t exist, and earn rewards in the app.{" "}
          <Link href="/parks">More about the park map</Link>.
        </p>
      </InfoSection>

      <InfoSection reverse title="Log your workouts at the park" color="#22c55e" image={{ src: "/app/workout-tracking.jpg", width: 720, height: 1280, alt: "OnBars app: tracking every set, rep and hold during a workout" }}>
        <p>
          Start a workout when you’re within a park’s range and log your sets, reps and holds as you train. Every
          ranked workout counts towards the park’s monthly leaderboard and earns you Aura.
        </p>
        <ul>
          <li>Workouts are saved even when you train offline.</li>
          <li>Build your own routines and pick one when you start a session.</li>
          <li>
            Train anywhere with a routine, no park needed. Those sessions are saved as unranked and don’t count on any
            leaderboard.
          </li>
          <li>Track your total workout time, reps and hold time with progress charts.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Spread your Aura and become Spot King" color="#6c40fb" image={{ src: "/app/spot-king-medals.jpg", width: 720, height: 1468, alt: "OnBars profile with Spot King medals for every month as King of a park" }}>
        <p>
          Every park on the map belongs to one of four Auras: Phoenix, Poseidon, Phantom or Primal. Upload an{" "}
          <strong>Aura Story</strong> with your skill to claim a park and paint its pin in your color. The athlete who
          trains the most time at a park each month becomes its <strong>Time Leader</strong>.
        </p>
        <p>
          Hold a park and you are its <strong>Spot King</strong>, with medals on your profile and rewards at the end
          of every monthly season. <Link href="/auras">Meet the four Auras</Link>.
        </p>
      </InfoSection>

      <InfoSection reverse title="Challenge athletes to a BarDuel" color="#fb406c" image={{ src: "/app/barduel-rules.jpg", width: 720, height: 1468, alt: "OnBars BarDuel rules: only clean reps count" }}>
        <p>
          Pick a skill, film your attempt at a park and challenge another athlete. They record their answer at any
          park, and the clean reps or hold time decide the winner. Only good form counts: no swinging, kipping or
          half reps. If the result is disputed, a judge reviews both videos.
        </p>
      </InfoSection>

      <InfoSection title="Skill progressions and exercise stats" color="#009bd4" image={{ src: "/app/exercise-analytics.jpg", width: 720, height: 1280, alt: "OnBars exercise analytics: muscle up history and personal records" }}>
        <p>
          Step-by-step ladders for the <strong>push up, pull up, dip and muscle up</strong>, plus skills like the
          planche. Find your starting stage, get a plan for today’s session and move up when you hit your goal.
        </p>
        <p>
          Every exercise has its own history and personal records, so you can see your progress over the last
          months.
        </p>
      </InfoSection>

      <InfoSection reverse title="Park Stories and the Bars Feed" color="#22c55e" image={{ src: "/app/bars-feed.jpg", width: 720, height: 1468, alt: "OnBars Bars Feed with a workout post, a BarDuel result and a new Time Leader" }}>
        <p>
          Post Daily Stories from the park you train at, follow local athletes and see what is happening at the bars
          near you: new Spot Kings, Aura takeovers, level ups and duel results.
        </p>
      </InfoSection>

      <InfoSection title="Become one of the first 1,000 Founders" color="#fb406c" image={{ src: "/app/founder.jpg", width: 720, height: 1468, alt: "OnBars Founder #1 of the first 1,000, with 1 year of Premium" }}>
        <p>
          The first 1,000 athletes to complete a ranked workout become <strong>OnBars Founders</strong>. You get a
          permanent Founder badge with your own number, which can never be earned again, and{" "}
          <strong>1 year of Premium for free</strong>.
        </p>
      </InfoSection>

      <InfoSection title="Available on iPhone and Android" color="#6c40fb">
        <p>
          OnBars is free to download on the App Store and Google Play, with an optional Premium upgrade. The app is
          available in English, Greek and French. Still have questions? <Link href="/faq">Read the FAQ</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

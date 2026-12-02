import Link from "next/link";
import InfoPage, { InfoSection } from "../components/InfoPage";

const title = "Calisthenics parks near you: the OnBars map of 65,000+ spots";
const description =
  "Find calisthenics and street workout parks near you on the OnBars map. Confirm unverified spots, add their equipment and photos, and earn rewards in the app.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/parks" },
  openGraph: { type: "website", siteName: "OnBars", title, description, url: "/parks" },
};

export default function Parks() {
  return (
    <InfoPage
      path="/parks"
      eyebrow="Calisthenics parks"
      title={
        <>
          Every bar in your city, on one <span className="text-aura">map.</span>
        </>
      }
      intro="Pull up bars, dip bars, parallel bars and monkey bars. OnBars maps more than 65,000 calisthenics and street workout spots, and the community confirms them one by one."
      cta="Find your nearest park."
      ctaText="Download OnBars and see the calisthenics parks around you, with their equipment, leaderboards and the Aura that owns them."
    >
      <InfoSection title="The closest park, in real time" color="#009bd4" image={{ src: "/app/map-explore.jpg", width: 720, height: 1280, alt: "OnBars map: explore calisthenics parks and find your next workout spot" }}>
        <p>
          Open the map and see the calisthenics parks closest to you in real time. Each pin is colored by the Aura
          that holds the park, so you can see at a glance who owns the spots in your city.
        </p>
      </InfoSection>

      <InfoSection title="Filter by equipment and distance" color="#22c55e">
        <p>
          Looking for a high pull up bar, dip bars or parallel bars? Filter the map by equipment or by distance and
          go straight to a park that has what your workout needs. Each park page shows its equipment and photos from
          the athletes who train there.
        </p>
      </InfoSection>

      <InfoSection reverse title="See who trains there" color="#6c40fb" image={{ src: "/app/map-spot-king.jpg", width: 720, height: 1280, alt: "OnBars park on the map with its Spot Farmer and the Start Workout button" }}>
        <p>Every park has its own page with:</p>
        <ul>
          <li>a monthly leaderboard of the athletes who train there the most,</li>
          <li>the current Spot King and the Aura that owns the park,</li>
          <li>Park Stories: sets and skills posted by athletes, right from the park.</li>
        </ul>
        <p>
          It’s the easiest way to find training partners and a calisthenics community in your area.
        </p>
      </InfoSection>

      <InfoSection title="Confirm spots and earn rewards" color="#fb406c" image={{ src: "/app/unverified-park.jpg", width: 720, height: 1468, alt: "OnBars Unverified Park: add its equipment and photos, or report it" }}>
        <p>
          Most of the 65,000+ spots on the map are still <strong>unverified</strong>: nobody has confirmed them yet,
          so they have no photos and no equipment listed. That’s where you come in.
        </p>
        <ul>
          <li>
            <strong>The park is there?</strong> Add its equipment and photos to confirm it.
          </li>
          <li>
            <strong>Something’s wrong?</strong> If the spot doesn’t exist, is private or the pin is in the wrong
            place, report it.
          </li>
          <li>
            <strong>A park is missing?</strong> Submit it from the app.
          </li>
        </ul>
        <p>Every confirmation and report earns you rewards in the app, and makes the map better for everyone.</p>
      </InfoSection>

      <InfoSection title="Train at the park, climb the leaderboard" color="#009bd4">
        <p>
          When you’re within a park’s range, start a workout and log your sets. Your training time counts towards
          the park’s monthly leaderboard, and you can claim the park for your Aura.{" "}
          <Link href="/features">See all OnBars features</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

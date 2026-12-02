import Link from "next/link";
import InfoPage, { InfoSection } from "../components/InfoPage";

const title = "Calisthenics parks in Greece: street workout spots on the OnBars map";
const description =
  "Find calisthenics and street workout parks across Greece, from Athens and Thessaloniki to the islands. OnBars started in Greece and its community is confirming parks all over the country.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/greece" },
  openGraph: { type: "website", siteName: "OnBars", title, description, url: "/greece" },
};

export default function Greece() {
  return (
    <InfoPage
      path="/greece"
      eyebrow="Greece"
      title={
        <>
          Calisthenics parks in <span className="text-aura">Greece.</span>
        </>
      }
      intro="OnBars was born in Greece. Its first community trains here, and every week more Greek parks get confirmed on the map."
      cta="Find your park in Greece."
      ctaText="Download OnBars and see the calisthenics parks near you, from your neighbourhood bars to the islands."
    >
      <InfoSection
        title="Street workout parks all over Greece"
        color="#009bd4"
        image={{ src: "/app/map-athens.jpg", width: 720, height: 1558, alt: "OnBars map with calisthenics parks around Penteli, Athens, and their Aura pins" }}
      >
        <p>
          From <strong>Athens</strong> and <strong>Thessaloniki</strong> to <strong>Patras</strong>,{" "}
          <strong>Heraklion</strong> and the islands, the OnBars map shows the outdoor calisthenics and street workout
          parks near you. Filter by equipment, like pull up bars, dip bars or parallel bars, and find the closest
          spot for today’s session.
        </p>
      </InfoSection>

      <InfoSection reverse title="Confirmed by Greek athletes" color="#22c55e" image={{ src: "/app/unverified-map.jpg", width: 720, height: 1470, alt: "An unverified calisthenics park on the OnBars map, waiting to be confirmed" }}>
        <p>
          Greek athletes are confirming the parks one by one: they add the equipment and photos of the parks they
          train at, and report the spots that don’t exist. Every confirmation earns rewards in the app, and makes the
          map more accurate for everyone. <Link href="/parks">How the park map works</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Claim your city for your Aura" color="#6c40fb">
        <p>
          Every park in Greece belongs to one of four Auras: Phoenix, Poseidon, Phantom or Primal. Train at your local
          park, claim it with your skill and paint your neighbourhood in your color.{" "}
          <Link href="/auras">Meet the Auras</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Next: the rest of the world" color="#fb406c">
        <p>
          OnBars is available worldwide on the App Store and Google Play, and spots in other countries are already on
          the map. They are waiting for their first local athletes to confirm them and claim them. Training outside
          Greece? Be the first in your city.
        </p>
        <p>The app is available in English, Greek and French.</p>
      </InfoSection>
    </InfoPage>
  );
}

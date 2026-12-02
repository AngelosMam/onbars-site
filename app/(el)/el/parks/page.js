import Link from "next/link";
import InfoPage, { InfoSection } from "../../../components/InfoPage";
import { pageMetadata } from "../../../i18n";

const title = "Πάρκα καλλισθενικής κοντά σου: ο χάρτης του OnBars με 65.000+ spots";
const description =
  "Βρες πάρκα καλλισθενικής και street workout κοντά σου στον χάρτη του OnBars. Επιβεβαίωσε spots, πρόσθεσε εξοπλισμό και φωτογραφίες, και κέρδισε rewards στην εφαρμογή.";

export const metadata = pageMetadata("el", "/parks", title, description);

export default function Parks() {
  return (
    <InfoPage
      lang="el"
      path="/parks"
      eyebrow="Πάρκα καλλισθενικής"
      title={
        <>
          Κάθε μονόζυγο της πόλης σου, σε έναν <span className="text-aura">χάρτη.</span>
        </>
      }
      intro="Μονόζυγα, δίζυγα, παράλληλες και monkey bars. Το OnBars έχει στον χάρτη πάνω από 65.000 spots για calisthenics και street workout, και η κοινότητα τα επιβεβαιώνει ένα ένα."
      cta="Βρες το πιο κοντινό πάρκο."
      ctaText="Κατέβασε το OnBars και δες τα πάρκα καλλισθενικής γύρω σου, με τον εξοπλισμό τους, τα leaderboards και την Aura που τα κρατάει."
    >
      <InfoSection
        title="Το πιο κοντινό πάρκο, σε πραγματικό χρόνο"
        color="#009bd4"
        image={{ src: "/app/map-explore.jpg", width: 720, height: 1280, alt: "Χάρτης OnBars: εξερεύνησε πάρκα καλλισθενικής και βρες πού θα προπονηθείς" }}
      >
        <p>
          Άνοιξε τον χάρτη και δες τα πάρκα καλλισθενικής που είναι πιο κοντά σου, σε πραγματικό χρόνο. Κάθε πινέζα έχει
          το χρώμα της Aura που κρατάει το πάρκο, για να βλέπεις με μια ματιά ποιος κρατάει τα spots της πόλης σου.
        </p>
      </InfoSection>

      <InfoSection title="Φίλτρο για εξοπλισμό και απόσταση" color="#22c55e">
        <p>
          Ψάχνεις ψηλό μονόζυγο, δίζυγο ή παράλληλες; Φίλτραρε τον χάρτη με βάση τον εξοπλισμό ή την απόσταση και πήγαινε
          κατευθείαν σε ένα πάρκο που έχει ό,τι χρειάζεται η προπόνησή σου. Κάθε πάρκο έχει σελίδα με τον εξοπλισμό του
          και φωτογραφίες από τους αθλητές που προπονούνται εκεί.
        </p>
      </InfoSection>

      <InfoSection
        reverse
        title="Δες ποιος προπονείται εκεί"
        color="#6c40fb"
        image={{ src: "/app/map-spot-king.jpg", width: 720, height: 1280, alt: "Πάρκο στον χάρτη του OnBars με τον Spot Farmer και το κουμπί Start Workout" }}
      >
        <p>Κάθε πάρκο έχει δική του σελίδα με:</p>
        <ul>
          <li>μηνιαίο leaderboard με τους αθλητές που προπονούνται εκεί περισσότερο,</li>
          <li>τον τωρινό Spot King και την Aura που κρατάει το πάρκο,</li>
          <li>Park Stories: σετ και skills που ανεβάζουν οι αθλητές, κατευθείαν από το πάρκο.</li>
        </ul>
        <p>Είναι ο πιο εύκολος τρόπος να βρεις παρέα για προπόνηση και κοινότητα calisthenics στην περιοχή σου.</p>
      </InfoSection>

      <InfoSection
        title="Επιβεβαίωσε spots και κέρδισε rewards"
        color="#fb406c"
        image={{ src: "/app/unverified-park.jpg", width: 720, height: 1468, alt: "Unverified Park στο OnBars: πρόσθεσε εξοπλισμό και φωτογραφίες ή κάνε report" }}
      >
        <p>
          Τα περισσότερα από τα 65.000+ spots του χάρτη είναι ακόμα <strong>unverified</strong>: κανείς δεν τα έχει
          επιβεβαιώσει, οπότε δεν έχουν ακόμα φωτογραφίες ή εξοπλισμό. Εκεί μπαίνεις εσύ.
        </p>
        <ul>
          <li>
            <strong>Το πάρκο υπάρχει;</strong> Πρόσθεσε τον εξοπλισμό και φωτογραφίες για να το επιβεβαιώσεις.
          </li>
          <li>
            <strong>Κάτι δεν πάει καλά;</strong> Αν το spot δεν υπάρχει, είναι ιδιωτικό ή η πινέζα είναι σε λάθος σημείο,
            κάνε report.
          </li>
          <li>
            <strong>Λείπει κάποιο πάρκο;</strong> Πρόσθεσέ το από την εφαρμογή.
          </li>
        </ul>
        <p>Κάθε επιβεβαίωση και κάθε report σου δίνει rewards στην εφαρμογή και κάνει τον χάρτη καλύτερο για όλους.</p>
      </InfoSection>

      <InfoSection title="Προπονήσου στο πάρκο, ανέβα στο leaderboard" color="#009bd4">
        <p>
          Όταν είσαι μέσα στην εμβέλεια ενός πάρκου, ξεκίνα προπόνηση και γράψε τα σετ σου. Ο χρόνος προπόνησής σου
          μετράει στο μηνιαίο leaderboard του πάρκου, και μπορείς να το διεκδικήσεις για την Aura σου.{" "}
          <Link href="/el/features">Δες όλες τις λειτουργίες του OnBars</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

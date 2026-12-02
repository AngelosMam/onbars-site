import Link from "next/link";
import InfoPage, { InfoSection } from "../../../components/InfoPage";
import { pageMetadata } from "../../../i18n";

const title = "Λειτουργίες του OnBars: χάρτης με πάρκα καλλισθενικής, Aura και BarDuels";
const description =
  "Όλες οι λειτουργίες του OnBars: χάρτης με 65.000+ spots για calisthenics, καταγραφή προπόνησης στο πάρκο, Aura Stories, Spot King, BarDuels, σκάλες προόδου και Bars Feed.";

export const metadata = pageMetadata("el", "/features", title, description);

export default function Features() {
  return (
    <InfoPage
      lang="el"
      path="/features"
      eyebrow="Λειτουργίες"
      title={
        <>
          Κάθε λειτουργία.
          <br />
          Φτιαγμένη για τα <span className="text-aura">μονόζυγα.</span>
        </>
      }
      intro="Το OnBars είναι η εφαρμογή calisthenics και street workout που είναι χτισμένη γύρω από τα μονόζυγα της πόλης σου. Από το να βρεις ένα πάρκο μέχρι να το κατακτήσεις, αυτά είναι όσα σου δίνει."
      cta="Δοκίμασέ τα όλα, δωρεάν."
    >
      <InfoSection
        title="Βρες πάρκα καλλισθενικής κοντά σου"
        color="#009bd4"
        image={{ src: "/app/parks-nearby.jpg", width: 720, height: 1558, alt: "Εφαρμογή OnBars: κοντινά πάρκα καλλισθενικής με φίλτρο για μονόζυγο, δίζυγο και push up" }}
      >
        <p>
          Ο χάρτης του OnBars έχει πάνω από <strong>65.000 spots για calisthenics και street workout</strong> σε όλο τον
          κόσμο. Φίλτραρε με βάση τον εξοπλισμό ή την απόσταση, δες φωτογραφίες και εξοπλισμό κάθε πάρκου, και ποια
          Aura το κρατάει και ποιος είναι πρώτος αυτή τη στιγμή.
        </p>
        <p>
          Τα περισσότερα spots είναι ακόμα <strong>unverified</strong> και περιμένουν την κοινότητα να τα επιβεβαιώσει.
          Πήγαινε σε ένα, πρόσθεσε τον εξοπλισμό και φωτογραφίες, ή κάνε report αν δεν υπάρχει, και κέρδισε rewards μέσα
          στην εφαρμογή. <Link href="/el/parks">Περισσότερα για τον χάρτη</Link>.
        </p>
      </InfoSection>

      <InfoSection
        reverse
        title="Κατέγραψε την προπόνησή σου στο πάρκο"
        color="#6c40fb"
        image={{ src: "/app/workout-tracking.jpg", width: 720, height: 1280, alt: "Εφαρμογή OnBars: καταγραφή κάθε σετ, επανάληψης και hold στην προπόνηση" }}
      >
        <p>
          Ξεκίνα προπόνηση όταν είσαι μέσα στην εμβέλεια ενός πάρκου και γράψε τα σετ, τις επαναλήψεις και τα holds σου
          καθώς προπονείσαι. Κάθε ranked προπόνηση μετράει στο μηνιαίο leaderboard του πάρκου και σου δίνει Aura.
        </p>
        <ul>
          <li>Οι προπονήσεις αποθηκεύονται ακόμα και χωρίς internet.</li>
          <li>Φτιάξε τις δικές σου ρουτίνες και διάλεξε μία όταν ξεκινάς.</li>
          <li>
            Προπονήσου οπουδήποτε με μια ρουτίνα, χωρίς πάρκο. Αυτές οι προπονήσεις αποθηκεύονται ως unranked και δεν
            μετράνε σε κανένα leaderboard.
          </li>
          <li>Δες τον συνολικό χρόνο προπόνησης, τις επαναλήψεις και τον χρόνο στα holds σε γραφήματα προόδου.</li>
        </ul>
      </InfoSection>

      <InfoSection
        title="Άπλωσε την Aura σου και γίνε Spot King"
        color="#22c55e"
        image={{ src: "/app/spot-king-medals.jpg", width: 720, height: 1468, alt: "Προφίλ στο OnBars με μετάλλια Spot King για κάθε μήνα ως King ενός πάρκου" }}
      >
        <p>
          Κάθε πάρκο στον χάρτη ανήκει σε μία από τις τέσσερις Auras: Phoenix, Poseidon, Phantom ή Primal. Ανέβασε ένα{" "}
          <strong>Aura Story</strong> με το skill σου για να διεκδικήσεις ένα πάρκο και να βάψεις την πινέζα του στο
          χρώμα σου. Ο αθλητής με τον περισσότερο χρόνο προπόνησης σε ένα πάρκο κάθε μήνα γίνεται ο{" "}
          <strong>Time Leader</strong> του.
        </p>
        <p>
          Κράτα ένα πάρκο και είσαι ο <strong>Spot King</strong> του, με μετάλλια στο προφίλ σου και rewards στο τέλος
          κάθε μηνιαίας σεζόν. <Link href="/el/auras">Γνώρισε τις τέσσερις Auras</Link>.
        </p>
      </InfoSection>

      <InfoSection
        reverse
        title="Προκάλεσε αθλητές σε BarDuel"
        color="#fb406c"
        image={{ src: "/app/barduel-rules.jpg", width: 720, height: 1468, alt: "Κανόνες BarDuel στο OnBars: μετράνε μόνο οι καθαρές επαναλήψεις" }}
      >
        <p>
          Διάλεξε ένα skill, βιντεοσκόπησε την προσπάθειά σου σε ένα πάρκο και προκάλεσε έναν άλλο αθλητή. Εκείνος
          απαντάει από οποιοδήποτε πάρκο, και νικητή βγάζουν οι καθαρές επαναλήψεις ή ο χρόνος στο hold. Μετράει μόνο η
          σωστή τεχνική: χωρίς κούνημα, kipping ή μισές επαναλήψεις. Αν υπάρξει ένσταση, ένας κριτής βλέπει και τα δύο
          βίντεο.
        </p>
      </InfoSection>

      <InfoSection
        title="Σκάλες προόδου και στατιστικά ασκήσεων"
        color="#009bd4"
        image={{ src: "/app/exercise-analytics.jpg", width: 720, height: 1280, alt: "Στατιστικά ασκήσεων στο OnBars: ιστορικό muscle up και προσωπικά ρεκόρ" }}
      >
        <p>
          Σκάλες προόδου βήμα βήμα για <strong>push up, pull up, dips και muscle up</strong>, αλλά και skills όπως το
          planche. Βρες από πού ξεκινάς, πάρε πλάνο για τη σημερινή προπόνηση και ανέβα επίπεδο όταν πιάσεις τον στόχο
          σου.
        </p>
        <p>Κάθε άσκηση έχει δικό της ιστορικό και προσωπικά ρεκόρ, για να βλέπεις την πρόοδό σου τους τελευταίους μήνες.</p>
      </InfoSection>

      <InfoSection
        reverse
        title="Park Stories και Bars Feed"
        color="#22c55e"
        image={{ src: "/app/bars-feed.jpg", width: 720, height: 1468, alt: "Bars Feed στο OnBars με post προπόνησης, αποτέλεσμα BarDuel και νέο Time Leader" }}
      >
        <p>
          Ανέβασε Daily Stories από το πάρκο που προπονείσαι, ακολούθησε αθλητές της περιοχής σου και δες τι γίνεται στα
          μονόζυγα κοντά σου: νέοι Spot Kings, Aura takeovers, level ups και αποτελέσματα από duels.
        </p>
      </InfoSection>

      <InfoSection
        title="Γίνε ένας από τους πρώτους 1.000 Founders"
        color="#fb406c"
        image={{ src: "/app/founder.jpg", width: 720, height: 1468, alt: "Founder #1 από τους πρώτους 1.000 στο OnBars, με 1 χρόνο Premium" }}
      >
        <p>
          Οι πρώτοι 1.000 αθλητές που ολοκληρώνουν μια ranked προπόνηση γίνονται <strong>OnBars Founders</strong>.
          Παίρνεις μόνιμο badge Founder με τον δικό σου αριθμό, που δεν θα δοθεί ποτέ ξανά, και{" "}
          <strong>1 χρόνο Premium δώρο</strong>.
        </p>
      </InfoSection>

      <InfoSection title="Διαθέσιμο για iPhone και Android" color="#6c40fb">
        <p>
          Το OnBars κατεβαίνει δωρεάν από το App Store και το Google Play, με προαιρετικό Premium. Η εφαρμογή είναι στα
          ελληνικά, στα αγγλικά και στα γαλλικά. Έχεις κι άλλες απορίες;{" "}
          <Link href="/el/faq">Διάβασε τις συχνές ερωτήσεις</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

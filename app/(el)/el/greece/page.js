import Link from "next/link";
import InfoPage, { InfoSection } from "../../../components/InfoPage";
import { pageMetadata } from "../../../i18n";

const title = "Πάρκα καλλισθενικής στην Ελλάδα: μονόζυγα και street workout κοντά σου | OnBars";
const description =
  "Βρες πάρκα καλλισθενικής και street workout σε όλη την Ελλάδα, από την Αθήνα και τη Θεσσαλονίκη μέχρι την Πάτρα, το Ηράκλειο και τα νησιά. Το OnBars γεννήθηκε στην Ελλάδα.";

export const metadata = pageMetadata("el", "/greece", title, description);

export default function Greece() {
  return (
    <InfoPage
      lang="el"
      path="/greece"
      eyebrow="Ελλάδα"
      title={
        <>
          Πάρκα καλλισθενικής στην <span className="text-aura">Ελλάδα.</span>
        </>
      }
      intro="Το OnBars γεννήθηκε στην Ελλάδα. Η πρώτη του κοινότητα προπονείται εδώ, και κάθε εβδομάδα επιβεβαιώνονται στον χάρτη όλο και περισσότερα ελληνικά πάρκα."
      cta="Βρες το πάρκο σου."
      ctaText="Κατέβασε το OnBars και δες τα πάρκα καλλισθενικής κοντά σου, από τα μονόζυγα της γειτονιάς σου μέχρι τα νησιά."
    >
      <InfoSection
        title="Πάρκα street workout σε όλη την Ελλάδα"
        color="#009bd4"
        image={{ src: "/app/map-athens.jpg", width: 720, height: 1558, alt: "Χάρτης OnBars με πάρκα καλλισθενικής γύρω από την Πεντέλη στην Αθήνα και τις πινέζες Aura" }}
      >
        <p>
          Από την <strong>Αθήνα</strong> και τη <strong>Θεσσαλονίκη</strong> μέχρι την <strong>Πάτρα</strong>, το{" "}
          <strong>Ηράκλειο</strong> και τα νησιά, ο χάρτης του OnBars δείχνει τα υπαίθρια πάρκα καλλισθενικής και street
          workout κοντά σου. Φίλτραρε με βάση τον εξοπλισμό, όπως μονόζυγο, δίζυγο ή παράλληλες, και βρες το πιο κοντινό
          σημείο για τη σημερινή σου προπόνηση.
        </p>
      </InfoSection>

      <InfoSection
        reverse
        title="Τα επιβεβαιώνουν Έλληνες αθλητές"
        color="#22c55e"
        image={{ src: "/app/unverified-map.jpg", width: 720, height: 1470, alt: "Πάρκο καλλισθενικής στον χάρτη του OnBars που περιμένει επιβεβαίωση" }}
      >
        <p>
          Έλληνες αθλητές επιβεβαιώνουν τα πάρκα ένα ένα: προσθέτουν τον εξοπλισμό και φωτογραφίες από τα πάρκα όπου
          προπονούνται, και κάνουν report τα spots που δεν υπάρχουν. Κάθε επιβεβαίωση δίνει rewards στην εφαρμογή και
          κάνει τον χάρτη πιο σωστό για όλους. <Link href="/el/parks">Πώς λειτουργεί ο χάρτης</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Κατάκτησε την πόλη σου για την Aura σου" color="#6c40fb">
        <p>
          Κάθε πάρκο στην Ελλάδα ανήκει σε μία από τις τέσσερις Auras: Phoenix, Poseidon, Phantom ή Primal. Προπονήσου
          στο πάρκο της γειτονιάς σου, διεκδίκησέ το με το skill σου και βάψε τη γειτονιά σου στο χρώμα σου.{" "}
          <Link href="/el/auras">Γνώρισε τις Auras</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Επόμενος σταθμός: όλος ο κόσμος" color="#fb406c">
        <p>
          Το OnBars κατεβαίνει σε όλο τον κόσμο από το App Store και το Google Play, και τα spots άλλων χωρών είναι ήδη
          στον χάρτη. Περιμένουν τους πρώτους ντόπιους αθλητές για να τα επιβεβαιώσουν και να τα διεκδικήσουν.
          Προπονείσαι εκτός Ελλάδας; Γίνε ο πρώτος στην πόλη σου.
        </p>
        <p>Η εφαρμογή είναι στα ελληνικά, στα αγγλικά και στα γαλλικά.</p>
      </InfoSection>
    </InfoPage>
  );
}

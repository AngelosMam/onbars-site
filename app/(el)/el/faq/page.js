import { pageMetadata } from "../../../i18n";
import InfoPage from "../../../components/InfoPage";
import Reveal from "../../../components/Reveal";
import { CONTACT_EMAIL } from "../../../links";

const title = "OnBars: συχνές ερωτήσεις για την εφαρμογή calisthenics";
const description =
  "Απαντήσεις για το OnBars: είναι δωρεάν, πού θα βρεις πάρκα καλλισθενικής, πώς λειτουργούν οι Auras, ο Spot King και τα BarDuels, προπόνηση χωρίς internet και άλλα.";

export const metadata = pageMetadata("el", "/faq", title, description);

// Plain-text answers: shown on the page and sent to Google as FAQ data.
const FAQS = [
  {
    q: "Τι είναι το OnBars;",
    a: "Το OnBars είναι μια gamified εφαρμογή calisthenics και street workout για iPhone και Android. Συνδυάζει χάρτη με 65.000+ spots για calisthenics, καταγραφή προπόνησης στο πάρκο και ένα παιχνίδι όπου οι αθλητές κατακτούν πάρκα για την Aura τους.",
  },
  {
    q: "Τι είναι το calisthenics;",
    a: "Το calisthenics είναι προπόνηση δύναμης με το βάρος του σώματος: έλξεις στο μονόζυγο, βυθίσεις στο δίζυγο, κάμψεις, muscle up και skills όπως η κατακόρυφος, το front lever ή το planche. Το street workout είναι calisthenics σε εξωτερικό χώρο, στα μονόζυγα των πάρκων, και γι' αυτό ακριβώς είναι φτιαγμένο το OnBars.",
  },
  {
    q: "Είναι το onbarsapp.com το επίσημο site του OnBars;",
    a: "Ναι. Το onbarsapp.com είναι το επίσημο site του OnBars, της εφαρμογής στο App Store και στο Google Play. Τα links για download σε αυτό το site οδηγούν κατευθείαν στην επίσημη εφαρμογή.",
  },
  {
    q: "Είναι δωρεάν το OnBars;",
    a: "Ναι. Το OnBars κατεβαίνει δωρεάν από το App Store και το Google Play. Ένα προαιρετικό Premium ξεκλειδώνει επιπλέον λειτουργίες, και οι πρώτοι 1.000 αθλητές που ολοκληρώνουν ranked προπόνηση παίρνουν 1 χρόνο Premium δώρο.",
  },
  {
    q: "Πώς βρίσκω πάρκα καλλισθενικής κοντά μου;",
    a: "Άνοιξε τον χάρτη στο OnBars για να δεις τα πάρκα καλλισθενικής και street workout που είναι πιο κοντά σου. Μπορείς να φιλτράρεις με βάση τον εξοπλισμό, όπως μονόζυγο ή δίζυγο, ή με βάση την απόσταση.",
  },
  {
    q: "Υπάρχουν πάρκα καλλισθενικής στην Ελλάδα;",
    a: "Ναι. Το OnBars γεννήθηκε στην Ελλάδα και ο χάρτης του έχει πάρκα καλλισθενικής και street workout σε όλη τη χώρα, από την Αθήνα και τη Θεσσαλονίκη μέχρι την Πάτρα, το Ηράκλειο και τα νησιά. Η κοινότητα τα επιβεβαιώνει ένα ένα.",
  },
  {
    q: "Είναι επιβεβαιωμένα όλα τα 65.000+ spots του χάρτη;",
    a: "Όχι ακόμα. Τα περισσότερα spots είναι unverified και περιμένουν την κοινότητα να τα επιβεβαιώσει. Πήγαινε σε ένα spot, πρόσθεσε τον εξοπλισμό και φωτογραφίες, ή κάνε report αν δεν υπάρχει, και κερδίζεις rewards στην εφαρμογή.",
  },
  {
    q: "Τι είναι οι OnBars Founders;",
    a: "Οι πρώτοι 1.000 αθλητές που ολοκληρώνουν ranked προπόνηση γίνονται OnBars Founders. Παίρνουν μόνιμο badge Founder με τον αριθμό τους, που δεν θα δοθεί ποτέ ξανά, και 1 χρόνο Premium δώρο.",
  },
  {
    q: "Τι είναι οι Auras;",
    a: "Υπάρχουν τέσσερις Auras: Phoenix, Poseidon, Phantom και Primal. Διαλέγεις μία όταν κάνεις εγγραφή, και κάθε πάρκο που κατακτάς παίρνει το χρώμα της στον χάρτη.",
  },
  {
    q: "Πώς κατακτάω ένα πάρκο;",
    a: "Προπονήσου στο πάρκο και ανέβασε ένα Aura Story, ένα σύντομο βίντεο με το skill με το οποίο διεκδικείς το πάρκο. Μόλις επιβεβαιωθεί, γίνεσαι ο Aura Farmer του πάρκου και η πινέζα του παίρνει το χρώμα σου.",
  },
  {
    q: "Τι είναι ο Spot King;",
    a: "Spot Kings είναι οι αθλητές που κρατάνε ένα πάρκο: ο Time Leader, που προπονήθηκε εκεί περισσότερο μέσα στον μήνα, και ο αθλητής που κρατάει την Aura του. Οι Spot Kings παίρνουν μετάλλια και rewards στο τέλος κάθε μηνιαίας σεζόν.",
  },
  {
    q: "Τι είναι το BarDuel;",
    a: "Το BarDuel είναι μια μονομαχία ένας προς έναν. Βιντεοσκοπείς ένα skill σε ένα πάρκο και προκαλείς έναν άλλο αθλητή, που πρέπει να ξεπεράσει τις καθαρές επαναλήψεις ή τον χρόνο σου στο hold. Μετράει μόνο η σωστή τεχνική, και αν υπάρξει ένσταση, ένας κριτής βλέπει τα βίντεο.",
  },
  {
    q: "Πρέπει να είμαι σε πάρκο για να χρησιμοποιήσω το OnBars;",
    a: "Οι ranked προπονήσεις γίνονται μέσα στην εμβέλεια ενός πάρκου. Μπορείς όμως να προπονηθείς και οπουδήποτε με τις δικές σου ρουτίνες. Αυτές οι προπονήσεις αποθηκεύονται ως unranked και δεν μετράνε σε κανένα leaderboard.",
  },
  {
    q: "Δουλεύει το OnBars χωρίς internet;",
    a: "Ναι. Οι προπονήσεις αποθηκεύονται στο κινητό σου ακόμα και χωρίς σύνδεση και συγχρονίζονται μόλις ξανασυνδεθείς.",
  },
  {
    q: "Λείπει ένα πάρκο κοντά μου. Μπορώ να το προσθέσω;",
    a: "Ναι. Μπορείς να προσθέσεις νέο πάρκο από την εφαρμογή, ή να βάλεις εξοπλισμό και φωτογραφίες σε ένα πάρκο που υπάρχει ήδη.",
  },
  {
    q: "Είναι διαθέσιμο το OnBars εκτός Ελλάδας;",
    a: "Ναι. Το OnBars ξεκίνησε από την Ελλάδα, όπου η πρώτη του κοινότητα επιβεβαιώνει πάρκα κάθε εβδομάδα, αλλά η εφαρμογή κατεβαίνει σε όλο τον κόσμο από το App Store και το Google Play. Τα spots άλλων χωρών είναι ήδη στον χάρτη και περιμένουν ντόπιους αθλητές να τα επιβεβαιώσουν και να τα κατακτήσουν.",
  },
  {
    q: "Σε ποιες γλώσσες είναι το OnBars;",
    a: "Η εφαρμογή OnBars είναι στα ελληνικά, στα αγγλικά και στα γαλλικά.",
  },
  {
    q: "Πώς επικοινωνώ με την ομάδα του OnBars;",
    a: `Στείλε μας email στο ${CONTACT_EMAIL} ή μήνυμα στο Instagram, στο @onbarsapp.`,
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
      lang="el"
      path="/faq"
      eyebrow="Συχνές ερωτήσεις"
      title={
        <>
          Ερωτήσεις για το <span className="text-aura">OnBars.</span>
        </>
      }
      intro="Όλα όσα θέλεις να ξέρεις για την εφαρμογή calisthenics, πριν πας στα μονόζυγα."
      jsonLd={[faqJsonLd]}
      cta="Έτοιμος για προπόνηση;"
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

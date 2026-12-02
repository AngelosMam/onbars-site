import { pageMetadata } from "../../../i18n";
import Image from "next/image";
import Link from "next/link";
import InfoPage, { InfoSection } from "../../../components/InfoPage";
import Reveal from "../../../components/Reveal";

const title = "Τι είναι οι Auras του OnBars; Phoenix, Poseidon, Phantom & Primal";
const description =
  "Οι τέσσερις Auras του OnBars: Phoenix, Poseidon, Phantom και Primal. Διάλεξε την Aura σου, κατάκτησε πάρκα καλλισθενικής με τα skills σου και άπλωσε το χρώμα σου στον χάρτη.";

export const metadata = pageMetadata("el", "/auras", title, description);

const AURAS = [
  { name: "Phoenix", src: "/app/aura-phoenix-3d.jpg", color: "#fb406c", text: "Overwhelming Passion & Relentless Drive" },
  { name: "Poseidon", src: "/app/aura-poseidon-3d.jpg", color: "#009bd4", text: "Unmatched Endurance & Deep Strength" },
  { name: "Phantom", src: "/app/aura-phantom-3d.jpg", color: "#6c40fb", text: "Silent Work & Superior Skill" },
  { name: "Primal", src: "/app/aura-primal-3d.jpg", color: "#22c55e", text: "Solid Discipline & Pure Instinct" },
];

export default function Auras() {
  return (
    <InfoPage
      lang="el"
      path="/auras"
      eyebrow="Auras"
      title={
        <>
          Ένας χάρτης.
          <br />
          Τέσσερις <span className="text-aura">Auras.</span>
        </>
      }
      intro="Στο OnBars κάθε αθλητής ανήκει σε μια Aura, και κάθε πάρκο καλλισθενικής στον χάρτη ανήκει κι αυτό σε μία. Διάλεξε τη δική σου και βάψε την πόλη σου στο χρώμα της."
      cta="Διάλεξε την Aura σου."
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

      <InfoSection title="Πώς λειτουργούν οι Auras;" color="#009bd4">
        <p>
          Όταν κάνεις εγγραφή στο OnBars διαλέγεις μία από τις τέσσερις Auras. Κάθε πάρκο που κατακτάς παίρνει το χρώμα
          της Aura σου στον χάρτη, οπότε κάθε πόλη γίνεται πεδίο μάχης ανάμεσα σε Phoenix, Poseidon, Phantom και Primal.
        </p>
      </InfoSection>

      <InfoSection title="Πώς κατακτάς ένα πάρκο;" color="#fb406c" image={{ src: "/app/aura-farming-skill.jpg", width: 720, height: 1280, alt: "Εφαρμογή OnBars: διάλεξε το skill με το οποίο διεκδικείς ένα πάρκο" }}>
        <p>
          Πήγαινε σε ένα πάρκο καλλισθενικής, προπονήσου μέσα στην εμβέλειά του και ανέβασε ένα <strong>Aura Story</strong>:
          ένα σύντομο βίντεο με το skill με το οποίο διεκδικείς το πάρκο. Μόλις επιβεβαιωθεί, γίνεσαι ο{" "}
          <strong>Aura Farmer</strong> του πάρκου και η πινέζα του παίρνει το χρώμα σου. Άλλοι αθλητές μπορούν να σου το
          πάρουν, οπότε συνέχισε να προπονείσαι για να το κρατήσεις.
        </p>
      </InfoSection>

      <InfoSection reverse title="Ανέβασε level στην Aura σου" color="#6c40fb" image={{ src: "/app/aura-level.jpg", width: 720, height: 1558, alt: "Phantom Aura level 15 στο OnBars" }}>
        <p>
          Οι προπονήσεις, τα claims και τα BarDuels σου δίνουν Aura, και το level σου ανεβαίνει όσο προπονείσαι. Τα
          μεγαλύτερα levels ξεκλειδώνουν νέα skills, και όποιος κρατάει ένα πάρκο γίνεται ο <strong>Spot King</strong>{" "}
          του, με μετάλλια στο προφίλ και rewards στο τέλος κάθε μηνιαίας σεζόν.
        </p>
      </InfoSection>

      <InfoSection title="Ποια Aura να διαλέξω;" color="#22c55e">
        <p>
          Διάλεξε αυτή που σου μοιάζει. Η <strong>Phoenix</strong> είναι πάθος και ορμή, η <strong>Poseidon</strong>{" "}
          αντοχή και δύναμη, η <strong>Phantom</strong> σιωπηλή δουλειά και τεχνική, η <strong>Primal</strong> πειθαρχία
          και ένστικτο. Μετά, πήγαινε να κατακτήσεις τα μονόζυγα της γειτονιάς σου.{" "}
          <Link href="/el/faq">Έχεις κι άλλες απορίες; Διάβασε τις συχνές ερωτήσεις</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

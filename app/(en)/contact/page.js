import { pageAlternates } from "../../i18n";
import PageShell from "../../components/PageShell";
import Reveal from "../../components/Reveal";
import CopyEmail from "../../components/CopyEmail";
import { InstagramIcon, MailIcon } from "../../components/icons";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "../../links";

export const metadata = {
  title: "Contact",
  description: "Questions, support or feedback about OnBars? Get in touch with the team.",
  alternates: pageAlternates("en", "/contact"),
};

export default function Contact() {
  return (
    <PageShell>
      <section className="max-w-xl mx-auto px-5 md:px-6 pt-32 md:pt-44 pb-24 md:pb-32 text-center">
        <Reveal intro>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">Contact</p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-balance">
            Get in <span className="text-aura">touch.</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-400 text-pretty">
            For questions, support or feedback, drop us a line anytime.
          </p>
        </Reveal>

        <Reveal intro delay={0.08}>
          <div className="mt-10 bg-aura rounded-[2rem] p-px">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-zinc-950 p-6 md:p-10">
              <div aria-hidden className="absolute -top-20 left-1/2 -translate-x-1/2 size-56 rounded-full bg-phantom/25 blur-[90px]" />
              <span className="relative mx-auto mb-6 grid place-items-center size-14 rounded-2xl border border-white/10 bg-white/5 text-poseidon">
                <MailIcon />
              </span>
              <div className="relative flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex-1 rounded-2xl bg-white px-5 py-3.5 font-semibold text-black transition hover:bg-zinc-200 active:scale-95 break-all"
                >
                  {CONTACT_EMAIL}
                </a>
                <CopyEmail email={CONTACT_EMAIL} />
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <InstagramIcon /> Or message us on Instagram
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

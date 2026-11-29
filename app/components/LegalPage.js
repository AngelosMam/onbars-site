import PageShell from "./PageShell";
import Reveal from "./Reveal";

// Layout for long text pages (privacy, terms).
export default function LegalPage({ title, updated, children }) {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-5 md:px-6 pt-28 md:pt-40 pb-24 md:pb-32">
        <Reveal intro>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">Legal</p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-balance">{title}</h1>
          <p className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            Last updated: {updated}
          </p>
        </Reveal>

        <Reveal intro delay={0.08}>
          <div className="mt-10 rounded-3xl border border-white/10 bg-zinc-950/60 p-6 md:p-12 space-y-12 text-zinc-400 leading-relaxed md:text-lg text-pretty">
            {children}
          </div>
        </Reveal>
      </article>
    </PageShell>
  );
}

export function LegalSection({ n, title, children }) {
  return (
    <section>
      {title && (
        <h2 className="flex items-baseline gap-3 text-xl md:text-2xl font-bold text-white mb-4">
          <span className="font-mono text-sm text-zinc-600">{String(n).padStart(2, "0")}</span>
          {title}
        </h2>
      )}
      <div className="space-y-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:marker:text-zinc-600 [&_strong]:text-zinc-200 [&_strong]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-white">
        {children}
      </div>
    </section>
  );
}

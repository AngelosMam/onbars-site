import Image from "next/image";
import Link from "next/link";
import PageShell from "./PageShell";
import Reveal from "./Reveal";
import DownloadCta from "./DownloadCta";
import { SITE_URL } from "../links";

const PAGES = [
  { href: "/features", label: "Features" },
  { href: "/parks", label: "Parks" },
  { href: "/greece", label: "Greece" },
  { href: "/auras", label: "Auras" },
  { href: "/faq", label: "FAQ" },
];

// Layout for the content pages (features, parks, auras, faq): heading,
// sections, links to the other pages and the download box.
export default function InfoPage({ path, eyebrow, title, intro, jsonLd = [], cta, ctaText, children }) {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "OnBars", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: eyebrow, item: `${SITE_URL}${path}` },
    ],
  };

  return (
    <PageShell>
      {[breadcrumbs, ...jsonLd].map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      <header className="max-w-3xl mx-auto px-5 md:px-6 pt-32 md:pt-44 pb-12 md:pb-16 text-center">
        <Reveal intro>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">{eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-balance">{title}</h1>
          <p className="mt-6 text-lg md:text-xl text-zinc-400 leading-relaxed text-pretty">{intro}</p>
        </Reveal>
      </header>

      {children}

      <nav aria-label="More about OnBars" className="max-w-3xl mx-auto px-5 md:px-6 pb-20 md:pb-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-5 text-center">
          More about OnBars
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {PAGES.filter((p) => p.href !== path).map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white active:scale-95"
            >
              {p.label}
            </Link>
          ))}
        </div>
      </nav>

      <DownloadCta title={cta}>{ctaText}</DownloadCta>
    </PageShell>
  );
}

// A titled block of text inside a content page, with an optional app
// screenshot (default 720x1309) next to it on desktop and below it on mobile.
// `reverse` puts the screenshot on the left on desktop.
export function InfoSection({ title, color, image, reverse = false, children }) {
  const text = (
    <>
      <h2 className="flex items-center gap-3 text-2xl md:text-3xl font-black tracking-tight text-balance mb-5">
        {color && <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />}
        {title}
      </h2>
      <div className="space-y-4 text-zinc-400 leading-relaxed md:text-lg text-pretty [&_strong]:text-zinc-200 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:marker:text-zinc-600 [&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-white">
        {children}
      </div>
    </>
  );

  if (!image) {
    return (
      <section className="max-w-3xl mx-auto px-5 md:px-6 pb-14 md:pb-20">
        <Reveal>{text}</Reveal>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-5 md:px-6 pb-14 md:pb-20">
      <Reveal
        className={`grid items-center gap-10 md:gap-16 ${reverse ? "md:grid-cols-[260px_1fr]" : "md:grid-cols-[1fr_260px]"}`}
      >
        <div>{text}</div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 720}
          height={image.height ?? 1309}
          sizes="260px"
          className={`mx-auto w-56 md:w-full h-auto rounded-[1.75rem] border border-white/10 shadow-2xl ${reverse ? "md:order-first" : ""}`}
          style={color ? { boxShadow: `0 0 60px -20px ${color}` } : undefined}
        />
      </Reveal>
    </section>
  );
}

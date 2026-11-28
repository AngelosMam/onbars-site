import Image from "next/image";
import { APP_STORE_URL, PLAY_STORE_URL } from "../links";

const STORES = [
  { href: APP_STORE_URL, src: "/app-store-badge.png", alt: "Download on the App Store", glow: "hover:border-cyan-400 hover:shadow-[0_0_28px_rgba(34,211,238,0.45)]" },
  { href: PLAY_STORE_URL, src: "/google-play-badge.png", alt: "Get it on Google Play", glow: "hover:border-green-400 hover:shadow-[0_0_28px_rgba(74,222,128,0.45)]" },
];

export default function StoreBadges({ className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {STORES.map((s) => (
        <a
          key={s.href}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center bg-black border border-zinc-700 rounded-xl px-2.5 py-1 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${s.glow}`}
        >
          <Image src={s.src} alt={s.alt} width={850} height={300} className="h-11 w-auto" />
        </a>
      ))}
    </div>
  );
}

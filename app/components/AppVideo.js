"use client";

import { useState } from "react";
import PhoneFrame from "./PhoneFrame";

// Muted loop of the app; "Watch full video" swaps in the full trailer with sound.
export default function AppVideo({ label = "Watch full video", className = "" }) {
  const [full, setFull] = useState(false);

  return (
    <div className={`flex flex-col items-center gap-5 ${className}`}>
      <PhoneFrame className="w-full">
        {full ? (
          <video
            key="full"
            src="/onbars-trailer.mp4"
            poster="/onbars-trailer-poster.jpg"
            autoPlay
            controls
            playsInline
            aria-label="OnBars full video"
            className="size-full object-contain"
          />
        ) : (
          <video
            key="loop"
            src="/onbars-hero-loop.mp4"
            poster="/onbars-hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="OnBars app: an athlete’s handstand push-up story on a park, then the map of nearby parks"
            className="size-full object-contain"
          />
        )}
      </PhoneFrame>
      {!full && (
        <button
          type="button"
          onClick={() => setFull(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white active:scale-95"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
          {label}
        </button>
      )}
    </div>
  );
}

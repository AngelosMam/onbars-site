"use client";

import { useEffect, useRef, useState } from "react";
import { SoundOffIcon, SoundOnIcon } from "./icons";

const TARGET_VOLUME = 0.4;

// Opt-in soundtrack: nothing is downloaded until the visitor presses play.
export default function SoundToggle() {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      clearInterval(fadeRef.current);
      audioRef.current?.pause();
    };
  }, []);

  const toggle = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/soundtrack.mp3");
      audioRef.current.loop = true;
    }
    const audio = audioRef.current;
    clearInterval(fadeRef.current);

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    audio.volume = 0;
    try {
      await audio.play();
    } catch {
      return;
    }
    setPlaying(true);
    fadeRef.current = setInterval(() => {
      audio.volume = Math.min(audio.volume + 0.05, TARGET_VOLUME);
      if (audio.volume >= TARGET_VOLUME) clearInterval(fadeRef.current);
    }, 150);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Mute soundtrack" : "Play soundtrack"}
      aria-pressed={playing}
      className={`relative grid place-items-center size-10 rounded-full border transition active:scale-90 ${
        playing
          ? "border-cyan-400/50 text-cyan-300 bg-cyan-400/10"
          : "border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600"
      }`}
    >
      {playing && <span className="absolute inset-0 rounded-full border border-cyan-400/40 animate-ping" />}
      {playing ? <SoundOnIcon /> : <SoundOffIcon />}
    </button>
  );
}

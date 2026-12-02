"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

const LABELS = {
  en: { aria: "Copy email address", copy: "Copy", copied: "Copied!" },
  el: { aria: "Αντιγραφή email", copy: "Αντιγραφή", copied: "Αντιγράφηκε!" },
};

export default function CopyEmail({ email, lang = "en" }) {
  const t = LABELS[lang];
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t.aria}
      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-300 transition-all hover:bg-white/10 hover:text-white active:scale-95"
    >
      {copied ? (
        <>
          <span className="text-primal"><CheckIcon /></span>
          <span className="text-primal">{t.copied}</span>
        </>
      ) : (
        <>
          <CopyIcon /> {t.copy}
        </>
      )}
    </button>
  );
}

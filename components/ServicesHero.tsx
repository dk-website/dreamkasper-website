"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DEV, SVI } from "@/lib/data";

/* Each sentence split into words and characters, with the staggered delay the char-in animation uses. */
const SENTENCES = SVI.map(([text, key, device]) => {
  let n = 0;
  return {
    device,
    words: text.split(" ").map((w) => ({
      isKey: w === key,
      chars: [...(w + " ")].map((ch) => ({ ch, delay: (0.3 + 0.0258 * n++).toFixed(3) })),
    })),
  };
});

export default function ServicesHero() {
  const [si, setSi] = useState(0);
  const sviRef = useRef<HTMLDivElement>(null);
  const devRef = useRef<HTMLDivElement>(null);
  const itRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  const place = useCallback(() => {
    const svi = sviRef.current, dev = devRef.current;
    const its = itRefs.current.filter(Boolean) as HTMLHeadingElement[];
    if (!svi || !dev || !its.length) return;
    svi.style.height = Math.max(...its.map((e) => e.offsetHeight)) + "px";
    const w = its[si].querySelector<HTMLElement>("[data-k]")!;
    const fs = parseFloat(getComputedStyle(svi).fontSize);
    const [dw, dh] = DEV[SVI[si][2]];
    const x = w.offsetLeft + w.offsetWidth + fs * 0.13;
    const y = w.offsetTop + (w.offsetHeight - dh * fs) / 2;
    dev.style.width = dw + "em";
    dev.style.height = dh + "em";
    dev.style.transform = `translate3d(${x}px,${y}px,0)`;
  }, [si]);

  useLayoutEffect(place, [place]);

  useEffect(() => {
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => removeEventListener("resize", place);
  }, [place]);

  useEffect(() => {
    // Reveal the device outline once it has been placed (static className, so React leaves it alone).
    sviRef.current?.classList.add("ready");
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const id = setInterval(() => {
      if (sviRef.current?.offsetParent !== null) setSi((s) => (s + 1) % SVI.length);
    }, 2950);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="svh" aria-label="Services introduction">
      <svg className="sarc" style={{ left: -170, bottom: -40 }} width="400" height="400" viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="170" fill="none" stroke="#9bdcfb" strokeWidth="3" strokeDasharray="12 11" />
        <path d="M262 54l-22 3 12 19" fill="none" stroke="#0a4f8f" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="352" cy="262" r="12" fill="#ef8a72" />
      </svg>
      <svg className="sarc" style={{ right: -190, top: 60 }} width="420" height="420" viewBox="0 0 420 420" aria-hidden="true">
        <circle cx="210" cy="210" r="180" fill="none" stroke="#9bdcfb" strokeWidth="3" strokeDasharray="12 11" />
        <path d="M88 74l22-5-3 22" fill="none" stroke="#0a4f8f" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="36" cy="262" r="15" fill="#04599c" />
      </svg>
      <div className="crumb2">
        <Link href="/">Home</Link> / Services
      </div>
      <div className="svt">Hello there</div>
      <div className="svi" ref={sviRef}>
        <div className={`dev is${SVI[si][2]}`} ref={devRef} aria-hidden="true">
          <div className="fr" />
          <svg className="ln ln-p" viewBox="0 0 56 87" preserveAspectRatio="none"><path d="M34.1 76H21.9" /></svg>
          <svg className="ln tl" viewBox="0 0 108 81" preserveAspectRatio="none"><path d="M95.5 32.5V48.5" /></svg>
          <svg className="ln d1" viewBox="0 0 104 81" preserveAspectRatio="none"><path d="M51.5 67V78" /></svg>
          <svg className="ln d2" viewBox="0 0 104 81" preserveAspectRatio="none"><path d="M38 79H66" /></svg>
        </div>
        {SENTENCES.map((s, i) => (
          <h2
            key={i}
            className={`it${i === si ? " on" : ""}`}
            aria-hidden="true"
            ref={(el) => { itRefs.current[i] = el; }}
          >
            {s.words.map((w, j) => (
              <span
                key={j}
                className="w"
                data-k={w.isKey ? "" : undefined}
                style={w.isKey ? { marginRight: `${DEV[s.device][2]}em` } : undefined}
              >
                {w.chars.map((c, k) => (
                  <span key={k} className="c" style={{ animationDelay: `${c.delay}s` }}>
                    {c.ch === " " ? " " : c.ch}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        ))}
        <span className="sr-only">{SVI.map((x) => x[0]).join(" ")}</span>
      </div>
    </section>
  );
}

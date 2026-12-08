"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const CHIP_WORDS = [
  ["Responsive", "Agile Experts", "Quality Services"],
  ["On time", "Latest Tech", "Flutter Experts"],
];

function Check() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#04599c" strokeWidth="2">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M7.5 12.5l3 3 6-7" />
    </svg>
  );
}

/** Sticky scroll hero: the phone frame widens into a laptop as you scroll. */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const notchRef = useRef<HTMLDivElement>(null);
  const hmRef = useRef<HTMLDivElement>(null);
  const hwRef = useRef<HTMLDivElement>(null);
  const i1Ref = useRef<HTMLImageElement>(null);
  const i2Ref = useRef<HTMLImageElement>(null);
  const cLRef = useRef<HTMLDivElement>(null);
  const cRRef = useRef<HTMLDivElement>(null);
  const aLRef = useRef<SVGSVGElement>(null);
  const aRRef = useRef<SVGSVGElement>(null);
  const wordRefs = useRef<(HTMLElement | null)[]>([]);

  /* phone → laptop */
  useEffect(() => {
    const hero = heroRef.current!, frame = frameRef.current!, notch = notchRef.current!;
    const hm = hmRef.current!, hw = hwRef.current!, i1 = i1Ref.current!, i2 = i2Ref.current!;
    const cL = cLRef.current!, cR = cRRef.current!, aL = aLRef.current!, aR = aRRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

    function draw() {
      const W = innerWidth, H = innerHeight, cx = W / 2, mob = W < 700;
      const range = hero.offsetHeight - H;
      // Mobile shows the finished (laptop) state statically; no scroll morph.
      const raw = reduce || mob ? 1 : cl(-hero.getBoundingClientRect().top / (range * 0.5), 0, 1);
      const p = ease(raw);
      const pw = mob ? W * 0.84 : Math.min(390, W * 0.8), lw = Math.min(1140, W * (mob ? 0.92 : 0.9));
      const fw = lerp(pw, lw, p), ftop = lerp(mob ? 84 : 62, mob ? 96 : 108, p);
      const fh = lerp(H - ftop + 60, Math.min(mob ? H * 0.62 : 620, H - ftop - 40), p);
      frame.style.width = fw + "px"; frame.style.top = ftop + "px"; frame.style.height = fh + "px";
      const r = lerp(mob ? 40 : 52, mob ? 28 : 40, p); frame.style.borderRadius = r + "px";
      notch.style.opacity = String(1 - cl(p * 2, 0, 1));
      const s1 = cl(1 - p * 2, 0, 1), s2 = cl(p * 2 - 1, 0, 1);
      hm.style.top = ftop + (mob ? 70 : 96) + "px"; hw.style.top = ftop + (mob ? 34 : 44) + "px";
      hm.style.width = Math.min(pw - 40, 620) + "px";
      hm.style.transform = `translateX(-50%) scale(${s1})`; hm.style.opacity = String(s1); hm.style.visibility = s1 ? "visible" : "hidden";
      hw.style.transform = `translateX(-50%) scale(${s2})`; hw.style.opacity = String(s2); hw.style.visibility = s2 ? "visible" : "hidden";
      const ih = mob ? Math.min(H * 0.3, 230) : cl(H * 0.47, 240, 390);
      const fb = ftop + fh;
      const bot = lerp(-40, Math.max(-40, H - fb - ih * 0.16), p);
      const w1 = (ih * 709) / 905;
      i1.style.height = ih + "px"; i2.style.height = ih * 0.96 + "px";
      const sh1 = mob ? W * 0.42 : Math.min(W * 0.3, 430), sh2 = mob ? W * 0.42 : Math.min(W * 0.28, 410);
      i1.style.left = cx - w1 + ih * 0.05 + "px"; i2.style.left = cx - ih * 0.06 + "px";
      i1.style.bottom = bot + "px"; i2.style.bottom = bot + "px";
      i1.style.transform = `translateX(${-(1 - p) * sh1}px)`; i2.style.transform = `translateX(${(1 - p) * sh2}px)`;
      cL.style.left = cx - lerp(430, 460, p) - cL.offsetWidth / 2 + "px"; cL.style.top = lerp(H * 0.46, ftop + 160, p) + "px";
      cR.style.left = cx + lerp(340, 400, p) + "px"; cR.style.top = lerp(H * 0.6, ftop + 250, p) + "px";
      aL.style.left = cx - 760 + "px"; aL.style.top = lerp(H * 0.2, ftop - 10, p) + "px";
      aR.style.left = cx + 420 + "px"; aR.style.top = lerp(H * 0.1, ftop - 60, p) + "px";
    }

    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => { draw(); tick = false; });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    draw();
    stickRef.current!.classList.add("ready");
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      ro.disconnect();
    };
  }, []);

  /* typing chips */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    wordRefs.current.forEach((b, k) => {
      if (!b) return;
      const words = CHIP_WORDS[k];
      let wi = 0, ci = 0, del = false;
      if (reduce) { b.textContent = words[0]; return; }
      const step = () => {
        const w = words[wi];
        if (!del) {
          ci++; b.textContent = w.slice(0, ci);
          if (ci === w.length) { del = true; timers[k] = setTimeout(step, 1700); return; }
        } else {
          ci--; b.textContent = w.slice(0, ci);
          if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
        }
        timers[k] = setTimeout(step, del ? 45 : 95);
      };
      timers[k] = setTimeout(step, 400 + k * 700);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <header className="hero" id="top" ref={heroRef}>
      <div className="stick" ref={stickRef}>
        <svg className="arc" ref={aLRef} width="520" height="520" viewBox="0 0 520 520">
          <circle cx="260" cy="260" r="230" fill="none" stroke="#9bdcfb" strokeWidth="3" strokeDasharray="14 12" />
          <path d="M330 52l-26 4 14 22" fill="none" stroke="#0a4f8f" strokeWidth="7" strokeLinejoin="round" />
          <circle cx="430" cy="420" r="16" fill="#04599c" />
        </svg>
        <svg className="arc" ref={aRRef} width="560" height="560" viewBox="0 0 560 560">
          <circle cx="280" cy="280" r="250" fill="none" stroke="#2f86c7" strokeWidth="3" strokeDasharray="14 12" />
          <path d="M118 92l26-6-4 26" fill="none" stroke="#0a4f8f" strokeWidth="7" strokeLinejoin="round" />
          <circle cx="40" cy="250" r="15" fill="#ef8a72" />
        </svg>
        <div className="frame" ref={frameRef}>
          <div className="notch" ref={notchRef} />
        </div>
        <div className="hh" ref={hmRef}>
          <h1>
            We are a Creative <span className="hl">Flutter</span> agency.
          </h1>
          <a className="btn" href="#contact">Let’s build something together</a>
        </div>
        <div className="hh" ref={hwRef}>
          <h1>
            We are a Creative <span className="hl">Flutter</span> &amp; <span className="hl">Web development</span> Agency.
          </h1>
          <a className="btn" href="#contact">Let’s build something together</a>
        </div>
        <img className="illu" ref={i1Ref} src="/assets/illu1.webp" alt="Designer holding up a lightbulb idea" />
        <img className="illu" ref={i2Ref} src="/assets/illu2.webp" alt="Developer presenting at a Dream Kasper workstation" />
        <div className="chip" ref={cLRef}>
          <Check />
          <b ref={(el) => { wordRefs.current[0] = el; }} />
        </div>
        <div className="chip" ref={cRRef}>
          <Check />
          <b ref={(el) => { wordRefs.current[1] = el; }} />
        </div>
      </div>
    </header>
  );
}

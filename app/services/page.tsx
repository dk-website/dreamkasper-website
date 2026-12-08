/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ServicesHero from "@/components/ServicesHero";
import { SERVICES, TECH, type ServiceIcon } from "@/lib/data";

export const metadata: Metadata = { title: "Services · Dream Kasper" };

const art = { viewBox: "0 0 120 120", fill: "none", stroke: "#fff", strokeWidth: 4 };
const ICONS: Record<ServiceIcon, ReactNode> = {
  mob: (
    <svg {...art}>
      <rect x="34" y="10" width="52" height="100" rx="10" fill="rgba(255,255,255,.12)" />
      <path d="M52 98h16" />
      <rect x="44" y="28" width="32" height="20" rx="4" />
      <path d="M44 58h32M44 68h22" />
    </svg>
  ),
  web: (
    <svg {...art}>
      <rect x="10" y="20" width="100" height="70" rx="8" fill="rgba(255,255,255,.12)" />
      <path d="M10 34h100M40 104h40M60 90v14" />
      <path d="M44 52l-10 10 10 10M76 52l10 10-10 10M64 48l-8 28" />
    </svg>
  ),
  ux: (
    <svg {...art}>
      <rect x="12" y="16" width="96" height="74" rx="8" fill="rgba(255,255,255,.12)" />
      <circle cx="38" cy="44" r="12" />
      <path d="M60 38h34M60 50h24M24 74h72" />
      <path d="M78 84l10 22 4-10 10-4z" fill="#fff" />
    </svg>
  ),
  ops: (
    <svg {...art}>
      <path d="M32 82a20 20 0 010-40 30 30 0 0157 8A16 16 0 0188 82z" fill="rgba(255,255,255,.12)" />
      <path d="M48 66a14 14 0 0124 0M72 66l4-8M72 66h-8" />
      <path d="M60 92v18M48 104l12 6 12-6" />
    </svg>
  ),
};

export default function ServicesPage() {
  return (
    <main id="services">
      <ServicesHero />

      <div className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="stats">
            <div><b>40+</b><span>Projects completed</span></div>
            <div><b>10+</b><span>Years in business</span></div>
            <div><b>30+</b><span>Clients served</span></div>
            <div><b>25+</b><span>Team members</span></div>
          </div>
        </div>
      </div>

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Technologies we ace in</h2>
          <p className="lead">The stack we reach for, chosen to fit what your product needs.</p>
          <div className="tech">
            {TECH.map(([f, n]) => (
              <span key={f}>
                <i><img src={`/assets/tech/${f}.svg`} alt="" width="26" height="26" /></i>
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "clamp(24px,3vw,40px)" }}>
        <div className="wrap">
          {SERVICES.map(([ic, t, k, d, pts]) => (
            <div className="srv" key={t}>
              <div className="art">{ICONS[ic]}</div>
              <div>
                <div className="k">{k}</div>
                <h2>{t}</h2>
                <p>{d}</p>
                <ul className="chk">
                  {pts.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="btns">
                  <a className="btn" href="#contact">Start a {t.toLowerCase()} project</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="band proc">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Every service follows the same six steps</h2>
              <p className="lead">Requirement gathering, research, strategy &amp; design, development, testing and launch.</p>
            </div>
            <Link className="btn" href="/#process">See how we work</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { CATS, FIRST, PROJECTS, type Category, type Project } from "@/lib/data";

export default function Portfolio() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const dlgRef = useRef<HTMLDialogElement>(null);
  const pgRef = useRef<HTMLDivElement>(null);

  let list = PROJECTS.filter((p) => cat === "all" || p.cat === cat);
  if (cat === "all")
    list = [...FIRST.map((n) => PROJECTS.find((p) => p.pg === n)!), ...list.filter((p) => !FIRST.includes(p.pg))];
  const shown = cat === "all" && !showAll ? list.slice(0, 9) : list;

  useEffect(() => {
    const dlg = dlgRef.current!;
    if (open && !dlg.open) dlg.showModal();
    if (pgRef.current) pgRef.current.scrollTop = 0;
  }, [open]);

  const close = () => dlgRef.current?.close();

  return (
    <>
      <section className="band" id="work">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Digital portfolio</h2>
              <p className="lead">
                Apps and platforms we have designed and shipped for clients in India, the US, Malaysia and beyond. Open
                any project for its full case study.
              </p>
            </div>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {CATS.map(([k, l]) => (
              <button key={k} aria-pressed={k === cat} onClick={() => setCat(k)}>
                {l}
                <span>{k === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === k).length}</span>
              </button>
            ))}
          </div>
          <div className="grid">
            {shown.map((p) => (
              <button key={p.pg} className="pc" aria-label={`Open ${p.name} case study`} onClick={() => setOpen(p)}>
                <img className="cv" src={`/assets/work/c${p.pg}.webp`} alt="" loading="lazy" />
                <div className="bd">
                  <div className="lg">
                    <img src={`/assets/work/l${p.pg}.webp`} alt="" loading="lazy" />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div className="tags">
                    {p.plat.map((x) => (
                      <span key={x} className="pl">{x}</span>
                    ))}
                    {p.stack.slice(0, 3).map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="more" style={cat === "all" ? undefined : { display: "none" }}>
            <button
              className="btn ghost"
              onClick={() => {
                const next = !showAll;
                setShowAll(next);
                if (!next) document.getElementById("work")?.scrollIntoView();
              }}
            >
              {showAll ? "Show fewer" : `Show all ${PROJECTS.length} projects`}
            </button>
          </div>
        </div>
      </section>

      <dialog
        ref={dlgRef}
        aria-label="Project case study"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (t === dlgRef.current || t.closest("[data-close]")) close();
        }}
      >
        <button className="x" aria-label="Close" onClick={close}>
          ×
        </button>
        {open && (
          <div className="md">
            <div className="pg" ref={pgRef}>
              {open.pg !== 6 ? (
                <img src={`/assets/work/p${open.pg}.webp`} alt={`${open.name} case study screens`} />
              ) : (
                <img src="/assets/work/c6.webp" alt="" />
              )}
            </div>
            <div className="info">
              <div
                className="lg"
                style={{ width: 64, height: 64, borderRadius: "50%", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,.14)" }}
              >
                <img src={`/assets/work/l${open.pg}.webp`} alt="" style={{ width: "100%", transform: "scale(1.12)" }} />
              </div>
              <h2 style={{ fontSize: 30, marginTop: 14 }}>{open.name}</h2>
              <p className="lead" style={{ fontSize: 16 }}>{open.desc}</p>
              <dl>
                <div>
                  <dt>Platform</dt>
                  <dd>{open.plat.join(", ")}</dd>
                </div>
                <div>
                  <dt>Tech stack</dt>
                  <dd className="tags" style={{ marginTop: 6 }}>
                    {open.stack.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </dd>
                </div>
                {open.design && (
                  <div>
                    <dt>Design</dt>
                    <dd>{open.design}</dd>
                  </div>
                )}
                {open.store && (
                  <div>
                    <dt>Available on</dt>
                    <dd>Google Play · App Store</dd>
                  </div>
                )}
                <div>
                  <dt>Category</dt>
                  <dd>{CATS.find((c) => c[0] === open.cat)![1]}</dd>
                </div>
              </dl>
              <a className="btn" style={{ marginTop: 24 }} href="#contact" data-close>
                Build something like this
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

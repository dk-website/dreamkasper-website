"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { BLOGS, BLOG_TAGS } from "@/lib/data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2022-12-25" → "25 Dec 2022" (en-IN short format, without depending on the runtime's locale data). */
const fmt = (d: string) => {
  const [y, m, dd] = d.split("-").map(Number);
  return `${dd} ${MONTHS[m - 1]} ${y}`;
};
const url = (s: string) => `https://www.dreamkasper.com/blogs/${s}`;

type Blog = (typeof BLOGS)[number];

function Meta({ b }: { b: Blog }) {
  return (
    <div className="meta">
      <span className="cat">{b[5]}</span>
      <span>{fmt(b[3])}</span>
      <span>{b[4]} min read</span>
    </div>
  );
}

export default function BlogList() {
  const [tag, setTag] = useState<(typeof BLOG_TAGS)[number]>("All");
  const [f, ...rest] = BLOGS.filter((b) => tag === "All" || b[5] === tag);

  return (
    <>
      <section className="ph">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Blogs
          </div>
          <h1>Some helpful resources for you to stay ahead</h1>
          <p>Dream Kasper updates, company news and hands-on Flutter guides for developers and startups.</p>
          <div className="tg" role="group" aria-label="Filter articles">
            {BLOG_TAGS.map((t) => (
              <button key={t} aria-pressed={t === tag} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div>
            {f && (
              <a className="feat" href={url(f[6])} target="_blank" rel="noopener">
                <img src={`/assets/blog/${f[0]}.webp`} alt="" />
                <div className="tx">
                  <Meta b={f} />
                  <h3>{f[1]}</h3>
                  <p style={{ marginTop: 10 }}>{f[2]}</p>
                  <span className="rd" style={{ marginTop: 18 }}>Read article ↗</span>
                </div>
              </a>
            )}
          </div>
          <div className="bgrid">
            {rest.map((b) => (
              <a key={b[6]} className="bc" href={url(b[6])} target="_blank" rel="noopener">
                <img src={`/assets/blog/${b[0]}.webp`} alt="" loading="lazy" />
                <div className="tx">
                  <Meta b={b} />
                  <h3>{b[1]}</h3>
                  <p>{b[2]}</p>
                  <span className="rd">Read article ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

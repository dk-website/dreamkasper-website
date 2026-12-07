"use client";

import { useState, type CSSProperties } from "react";
import { PEOPLE, VIDEOS, YT_CHANNEL, type PersonKey } from "@/lib/data";

function Play({ size, fill }: { size: number; fill: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" fill={fill} />
    </svg>
  );
}

/** YouTube thumbnails: hqdefault (always exists; `cover` crops its letterbox to 16:9) under maxresdefault (sharp, not always generated). */
function thumb(yt: string) {
  if (!yt) return undefined;
  const base = `https://i.ytimg.com/vi/${encodeURIComponent(yt)}`;
  return { "--thumb": `url(${base}/hqdefault.jpg)`, "--thumb-hd": `url(${base}/maxresdefault.jpg)` } as CSSProperties;
}

export default function Videos() {
  const [who, setWho] = useState<PersonKey>("cto");
  const [cur, setCur] = useState(0);
  const [mode, setMode] = useState<"poster" | "missing" | "playing">("poster");

  const vs = VIDEOS.filter((v) => v.who === who);
  const v = vs[cur];
  const pp = PEOPLE[who];

  return (
    <section className="band vid" id="videos">
      <div className="wrap">
        <h2>Inside Dream Kasper</h2>
        <p className="lead">
          Our CTO and Head of Product on how we pick technology, shape products and ship them — straight from our
          YouTube channel.
        </p>
        <div className="tabs" role="tablist">
          {(Object.entries(PEOPLE) as [PersonKey, (typeof PEOPLE)[PersonKey]][]).map(([k, p]) => (
            <button
              key={k}
              className="tab"
              role="tab"
              aria-selected={k === who}
              onClick={() => { setWho(k); setCur(0); setMode("poster"); }}
            >
              <span className="av">{p.ini}</span>
              <span>
                <strong>{p.name}</strong>
                <small>{p.role}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="vgrid">
          <div>
            <div className="player">
              {mode === "playing" ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.yt)}?autoplay=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <button
                    className={v.yt ? "poster thumb" : "poster"}
                    style={thumb(v.yt)}
                    aria-label={`Play ${v.title}`}
                    onClick={() => setMode(v.yt ? "playing" : "missing")}
                  >
                    {!v.yt && <span className="big">{pp.ini}</span>}
                    <span className="pl"><Play size={30} fill="#04599c" /></span>
                    <h3>{v.title}</h3>
                    <span>{pp.name} · {pp.role}</span>
                  </button>
                  {mode === "missing" && <p className="msg">Add this video’s YouTube ID to play it here.</p>}
                </>
              )}
            </div>
            <a
              className="yt"
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener"
            >
              Watch on YouTube ↗
            </a>
          </div>
          <div className="list">
            {vs.map((x, i) => (
              <button key={x.title} className="li" aria-current={i === cur} onClick={() => { setCur(i); setMode("poster"); }}>
                <span className={x.yt ? "th thumb" : "th"} style={thumb(x.yt)}><Play size={20} fill="#fff" /></span>
                <span>
                  <b>{x.title}</b>
                  <small>{pp.name}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
        {vs.some((x) => !x.yt) && (
          <p className="note">Sample video titles — replace with your YouTube links in the VIDEOS list.</p>
        )}
      </div>
    </section>
  );
}

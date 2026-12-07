"use client";

import { useRef } from "react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const carRef = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const car = carRef.current!;
    const card = car.querySelector<HTMLElement>(".q")!;
    car.scrollBy({ left: d * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <section className="band tst">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>What our clients say</h2>
            <p className="lead">From founders and directors we’ve built with.</p>
          </div>
          <div className="arr">
            <button aria-label="Previous testimonial" onClick={() => go(-1)}>←</button>
            <button aria-label="Next testimonial" onClick={() => go(1)}>→</button>
          </div>
        </div>
        <div
          className="car"
          ref={carRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          {TESTIMONIALS.map(([q, n, r]) => (
            <figure className="q" key={n}>
              <blockquote>{q}</blockquote>
              <cite>
                {n}
                <small>{r}</small>
              </cite>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

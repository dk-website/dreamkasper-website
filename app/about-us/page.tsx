/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { INSTAGRAM } from "@/lib/data";

export const metadata: Metadata = { title: "About us · Dream Kasper" };

export default function AboutPage() {
  return (
    <main id="about-us">
      <section className="ph">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> / About us</div>
          <h1>We are a Flutter agency based in Mumbai<span className="dot" /></h1>
          <p>
            A team of mobile developers, UI/UX designers, engineers and visionaries helping founders around the world
            turn ideas into products people use.
          </p>
          <div className="statrow">
            <div><b>2017</b><span>Founded</span></div>
            <div><b>40+</b><span>Projects delivered</span></div>
            <div><b>30+</b><span>Clients served</span></div>
            <div><b>25+</b><span>Team strength</span></div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="ab">
            <div>
              <h2>Where idea, tech and execution meet</h2>
              <p>
                We started Dream Kasper with one goal: help clients reach their business goals with innovative, modern
                solutions designed around their specific needs.
              </p>
              <p>
                Our mobile and web professionals have built applications of every level of complexity — from
                neighbourhood social apps and IoT companions to health-tech platforms and fintech tools — for clients in
                India, the US, Malaysia and beyond.
              </p>
              <div className="btns">
                <Link className="btn" href="/#work">See our portfolio</Link>
                <a className="btn ghost" href="#contact">Work with us</a>
              </div>
            </div>
            <div className="venn">
              <img src="/assets/about/venn.webp" alt="Venn diagram: Idea, Tech and Execution overlap to create Business" />
            </div>
          </div>
          <div className="vals">
            <div><h3>Idea</h3><p>We start with your goal and the people you are building for.</p></div>
            <div><h3>Tech</h3><p>Flutter, React, Node and cloud — chosen for what the product needs.</p></div>
            <div><h3>Execution</h3><p>Clear scope, steady sprints and on-time releases.</p></div>
          </div>
        </div>
      </section>

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Our visionary leaders</h2>
          <p className="lead">The people who set the direction for every product we ship.</p>
          <div className="leaders">
            <article className="ld">
              <img src="/assets/about/vasu.webp" alt="Vasu Chashmawala" />
              <div>
                <h3>Vasu Chashmawala</h3>
                <div className="role">Co-Founder &amp; CEO</div>
                <p>Leads client partnerships and company strategy.</p>
                <div className="soc">
                  <a href="https://www.linkedin.com/in/vasu-chashmawala-845437177/" target="_blank" rel="noopener">LinkedIn ↗</a>
                  <a href="https://www.instagram.com/vasuchashmawala/" target="_blank" rel="noopener">Instagram ↗</a>
                </div>
              </div>
            </article>
            <article className="ld">
              <img src="/assets/about/sachin.webp" alt="Sachin Darde" />
              <div>
                <h3>Sachin Darde</h3>
                <div className="role">Founder &amp; CTO</div>
                <p>Leads engineering, architecture and the Flutter practice.</p>
                <div className="soc">
                  <a href="https://www.linkedin.com/in/sachin-darde-016934143/" target="_blank" rel="noopener">LinkedIn ↗</a>
                  <a href="https://www.instagram.com/itachi_hero_inside_darkness/" target="_blank" rel="noopener">Instagram ↗</a>
                  <Link href="/#videos">Watch his talks</Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>The more we share, the more we gain</h2>
              <p className="lead">Bite-sized Flutter and Dart lessons from our team, shared on Instagram.</p>
            </div>
            <a className="btn" href="https://www.instagram.com/dreamkasper/" target="_blank" rel="noopener">
              Follow us on Instagram ↗
            </a>
          </div>
          <div className="ig">
            {INSTAGRAM.map(([id, t], k) => (
              <a key={id} href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener" aria-label={`${t} on Instagram`}>
                <img src={`/assets/about/ig${k + 1}.webp`} alt={t} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

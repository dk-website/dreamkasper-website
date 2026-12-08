import Link from "next/link";
import Hero from "@/components/home/Hero";
import Portfolio from "@/components/home/Portfolio";
import Testimonials from "@/components/home/Testimonials";
import Videos from "@/components/home/Videos";

const STEPS: [string, string][] = [
  ["Requirement gathering", "Planning and collecting everything we need to know."],
  ["Research", "Finding the real explanation behind each problem."],
  ["Strategy & design", "Weighing many solutions to shape your idea."],
  ["Development", "Building in measured, efficient sprints."],
  ["Testing", "Finding and fixing bugs before release."],
  ["Launch", "Putting your product and brand online."],
];

const icon = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 1.8 };

export default function Home() {
  return (
    <main id="home">
      <Hero />

      {/* SERVICES */}
      <section className="band" id="svc-home">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Services we offer</h2>
              <p className="lead">Design, build and ship — one team from the first wireframe to the cloud it runs on.</p>
            </div>
            <Link className="btn ghost" href="/services">View all our services</Link>
          </div>
          <div className="svc">
            <article className="sv">
              <div className="ico">
                <svg {...icon}><path d="M3 5h18v11H3zM8 20h8M12 16v4" /><circle cx="9" cy="10" r="2" /><path d="M13 9h5M13 12h3" /></svg>
              </div>
              <h3>UI/UX design</h3>
              <ul><li>Responsive website design</li><li>Mobile app design</li><li>Graphic design</li><li>UX strategy &amp; design</li></ul>
            </article>
            <article className="sv">
              <div className="ico">
                <svg {...icon}><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></svg>
              </div>
              <h3>Mobile development</h3>
              <ul><li>Android apps</li><li>iOS apps</li><li>Hybrid apps in Flutter</li></ul>
            </article>
            <article className="sv">
              <div className="ico">
                <svg {...icon}><path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" /></svg>
              </div>
              <h3>Web development</h3>
              <ul><li>Static &amp; dynamic websites</li><li>Responsive web design</li><li>CMS web design</li></ul>
            </article>
            <article className="sv">
              <div className="ico">
                <svg {...icon}><path d="M7 18a4 4 0 010-8 6 6 0 0111.5 2A3 3 0 0118 18z" /><path d="M12 12v4M10 14h4" /></svg>
              </div>
              <h3>DevOps</h3>
              <ul><li>Cloud deployment</li><li>Security</li><li>Hosting</li></ul>
            </article>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="band proc" id="process">
        <div className="wrap">
          <h2>How we work</h2>
          <p className="lead">Six steps, the same on every project — so you always know what happens next.</p>
          <div className="steps">
            {STEPS.map(([t, d], i) => (
              <div className="st" key={t}>
                <i>{i + 1}</i>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Portfolio />
      <Videos />

      {/* WHY + STATS */}
      <section className="band" id="why">
        <div className="wrap">
          <div className="why">
            <div>
              <h2>Why work with Dream Kasper?</h2>
              <p className="lead">
                A Flutter team based in Mumbai, building mobile apps, web platforms and IoT companions for founders
                worldwide since 2017.
              </p>
              <div className="btns">
                <a className="btn" href="#contact">Contact us</a>
                <Link className="btn ghost" href="/about-us">Learn more about us</Link>
              </div>
            </div>
            <div className="pts">
              <div><h3>Experienced team</h3><p>Developers who have competed at national-level hackathons.</p></div>
              <div><h3>On-time delivery</h3><p>Your release lands when we said it would.</p></div>
              <div><h3>Quality services</h3><p>High engineering standards at a reasonable cost.</p></div>
              <div><h3>Latest tech</h3><p>We keep pace as Flutter, cloud and AI tooling evolve.</p></div>
            </div>
          </div>
          <div className="stats">
            <div><b>40+</b><span>Projects delivered</span></div>
            <div><b>30+</b><span>Clients served</span></div>
            <div><b>10+</b><span>Years in business</span></div>
            <div><b>25+</b><span>Team strength</span></div>
          </div>
        </div>
      </section>

      <Testimonials />
    </main>
  );
}

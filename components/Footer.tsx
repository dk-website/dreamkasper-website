import Link from "next/link";

export default function Footer() {
  return (
    <>
      <section className="band cta" id="contact">
        <div className="wrap">
          <h2>Have a product idea? Let’s build it together.</h2>
          <p>Tell us what you are making. We reply within one working day with next steps.</p>
          <a className="btn w" href="mailto:contact@dreamkasper.com">
            Get in touch — contact@dreamkasper.com
          </a>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="ft">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.webp" alt="Dream Kasper" />
              <p style={{ maxWidth: 340, marginTop: 14 }}>
                Flutter &amp; web development agency building products for founders across the world.
              </p>
            </div>
            <div>
              <h3>Explore</h3>
              <ul>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/#work">Portfolio</Link></li>
                <li><Link href="/#videos">Leadership videos</Link></li>
                <li><Link href="/about-us">About us</Link></li>
                <li><Link href="/blogs">Blogs</Link></li>
              </ul>
            </div>
            <div>
              <h3>Reach us</h3>
              <ul>
                <li><a href="tel:+919409349274">+91 94093 49274</a></li>
                <li><a href="mailto:contact@dreamkasper.com">contact@dreamkasper.com</a></li>
                <li>C-7, 401 Morya Building, Gauri Estate, Badlapur, Thane, Maharashtra 421503</li>
                <li>
                  <a href="https://www.instagram.com/dreamkasper/" target="_blank" rel="noopener">Instagram</a>
                  {" · "}
                  <a href="https://www.linkedin.com/company/dream-kasper/" target="_blank" rel="noopener">LinkedIn</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="cp">© Dream Kasper LLP 2017–2026. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}

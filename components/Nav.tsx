"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/services", label: "Services", key: "/services" },
  { href: "/#work", label: "Portfolio", key: "/#work" },
  { href: "/about-us", label: "About us", key: "/about-us" },
  { href: "/blogs", label: "Blogs", key: "/blogs" },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onHash = () => setHash(window.location.hash);
    onScroll();
    onHash();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, [pathname]);

  const current = (key: string) => (key === "/#work" ? isHome && hash === "#work" : pathname === key);

  return (
    <nav className={`nav${scrolled || !isHome ? " on" : ""}`}>
      <Link href="/" aria-label="Dream Kasper home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo.webp" alt="Dream Kasper" />
      </Link>
      <button
        className="menu"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <ul
        className={open ? "open" : undefined}
        onClick={(e) => {
          const a = (e.target as HTMLElement).closest("a");
          if (!a) return;
          setOpen(false);
          // Next's client navigation to "/#work" uses pushState, which fires no hashchange.
          setHash(new URL(a.href).hash);
        }}
      >
        {LINKS.map((l) => (
          <li key={l.key}>
            <Link href={l.href} aria-current={current(l.key) ? "page" : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <a className="btn w" href="#contact">
            Contact Us
          </a>
        </li>
      </ul>
    </nav>
  );
}

"use client";

import { useState } from "react";

const LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#roi-calculator", label: "ROI Calculator" },
  { href: "#pilot", label: "30-Day Pilot" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img
            className="brand-mark"
            src="/images/brand/h1-mark-dark-v2.svg"
            alt=""
            width={238}
            height={277}
          />
          <span className="brand-name">H1 Quote Recovery</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-ghost header-call" href="mailto:london@h1quoterecovery.com">
            Email London
          </a>
          <a className="btn btn-brass" href="#contact">
            Request a Pilot
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="mailto:london@h1quoterecovery.com" onClick={() => setOpen(false)}>
            Email London
          </a>
          <a className="menu-cta" href="#contact" onClick={() => setOpen(false)}>
            Request a Pilot
          </a>
        </nav>
      ) : null}
    </header>
  );
}

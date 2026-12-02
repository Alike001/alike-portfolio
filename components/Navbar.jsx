"use client";

import { useState } from "react";

const links = [["Work", "#work"], ["About", "#about"], ["Writing", "#writing"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-header-inner page-shell">
        <a href="#top" className="wordmark" aria-label="Alike, back to top">ALIKE<span aria-hidden="true">*</span></a>
        <nav className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="#contact" className="mobile-contact" onClick={() => setOpen(false)}>Get in touch ↗</a>
        </nav>
        <a href="#contact" className="header-contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "+"}</span></button>
      </div>
    </header>
  );
}

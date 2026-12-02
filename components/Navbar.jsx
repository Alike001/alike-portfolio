"use client";

import { useState } from "react";

const links = [["Work", "#work"], ["Open source", "#open-source"], ["About", "#about"], ["Writing", "#writing"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-nav-shell">
    <div className="nav-inner shell">
      <a className="nav-mark" href="#top" aria-label="Alike, back to top">ALIKE<span>001</span></a>
      <nav className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></a>)}
        <a className="nav-mobile-contact" href="#contact" onClick={() => setOpen(false)}>Contact<span aria-hidden="true">↗</span></a>
      </nav>
      <a className="nav-contact" href="#contact">LET&apos;S TALK <span aria-hidden="true">↗</span></a>
      <button className="nav-menu" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>{open ? "CLOSE" : "MENU"}<span aria-hidden="true">{open ? "×" : "+"}</span></button>
    </div>
  </header>;
}

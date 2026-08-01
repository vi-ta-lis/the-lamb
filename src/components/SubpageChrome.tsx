"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

export default function SubpageChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [glow, setGlow] = useState({ x: -500, y: -500 });

  const links = [
    { href: "/#about", label: "About" },
    { href: "/#work", label: "Selected work" },
    { href: "/#gallery", label: "Frames" },
    { href: "/#services", label: "Services" },
  ];

  return (
    <div onPointerMove={event => setGlow({ x: event.clientX, y: event.clientY })}>
      <div className="noise" /><div className="cursor-glow" style={{ left: glow.x, top: glow.y }} />
      <header className="site-header">
        <Link className="brand" href="/">THE LAMB</Link>
        <nav className="nav">
          {links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <a className="nav-link" href="mailto:scnthelamb@gmail.com">Let&apos;s talk <span>↗</span></a>
        <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "✕" : "☰"}</button>
      </header>
      {menuOpen && <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {links.map(link => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        <a href="mailto:scnthelamb@gmail.com" onClick={() => setMenuOpen(false)}>Let&apos;s talk ↗</a>
      </div>
      <main className="subpage-main">{children}</main>
      <footer>
        <Link className="brand" href="/">THE LAMB</Link>
        <p>© 2026 / ALL RIGHTS RESERVED</p>
        <div><a href="#">Instagram</a></div>
      </footer>
    </div>
  );
}

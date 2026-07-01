"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Experiences", href: "/experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const waUrl = "https://wa.me/60XXXXXXXXX?text=Hi%20J.%20Inspired";
  return (
    <nav style={{ background: "white", borderBottom: "1px solid rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--brand-green)", textDecoration: "none" }}>
          J. Inspired
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} style={{ color: "var(--brand-charcoal)", fontWeight: 500, fontSize: "0.95rem", textDecoration: "none" }}>
              {link.label}
            </Link>
          ))}
          <a href={waUrl} style={{ background: "var(--brand-green)", color: "white", padding: "0.625rem 1.25rem", borderRadius: "4px", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }}>
            Talk to Us
          </a>
        </div>
      </div>
    </nav>
  );
}
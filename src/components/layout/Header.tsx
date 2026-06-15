"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="nav">
            <div className="nav-container">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span style={{
                        fontFamily: "Georgia, serif",
                        fontSize: "1.5rem",
                        fontWeight: "700",
                        color: "var(--brand-green)",
                        letterSpacing: "-0.02em"
                    }}>
                        J. Inspired
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/experiences" style={{
                        color: "var(--brand-charcoal)",
                        fontWeight: "500",
                        fontSize: "0.95rem",
                        transition: "color 0.2s"
                    }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-charcoal)")}
                    >
                        Experiences
                    </Link>
                    <Link href="/destinations" style={{
                        color: "var(--brand-charcoal)",
                        fontWeight: "500",
                        fontSize: "0.95rem"
                    }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-charcoal)")}
                    >
                        Destinations
                    </Link>
                    <Link href="/marketplace" style={{
                        color: "var(--brand-charcoal)",
                        fontWeight: "500",
                        fontSize: "0.95rem"
                    }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-charcoal)")}
                    >
                        Marketplace
                    </Link>
                    <Link href="/blog" style={{
                        color: "var(--brand-charcoal)",
                        fontWeight: "500",
                        fontSize: "0.95rem"
                    }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-charcoal)")}
                    >
                        Blog
                    </Link>
                    <Link href="/about" style={{
                        color: "var(--brand-charcoal)",
                        fontWeight: "500",
                        fontSize: "0.95rem"
                    }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-green)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-charcoal)")}
                    >
                        About
                    </Link>

                    href="https://wa.me/60123700348?text=Hi%20J.%20Inspired%2C%20I'm%20interested%20in%20learning%20more%20about%20your%20experiences."
                    className="btn-primary"
                    style={{ padding: "0.625rem 1.25rem", fontSize: "0.9rem" }}
          >
                    Talk to Us
                </a>
            </div>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden flex flex-col gap-1.5 p-2"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <span style={{
                    display: "block",
                    width: "24px",
                    height: "2px",
                    background: "var(--brand-charcoal)",
                    transition: "all 0.2s",
                    transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none"
                }} />
                <span style={{
                    display: "block",
                    width: "24px",
                    height: "2px",
                    background: "var(--brand-charcoal)",
                    transition: "all 0.2s",
                    opacity: menuOpen ? 0 : 1
                }} />
                <span style={{
                    display: "block",
                    width: "24px",
                    height: "2px",
                    background: "var(--brand-charcoal)",
                    transition: "all 0.2s",
                    transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none"
                }} />
            </button>
        </div>

      {/* Mobile Menu */ }
    {
        menuOpen && (
            <div style={{
                background: "var(--brand-white)",
                borderTop: "1px solid rgba(0,0,0,0.08)",
                padding: "1.5rem"
            }}>
                <div className="flex flex-col gap-4">
                    <Link href="/experiences" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>Experiences</Link>
                    <Link href="/destinations" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>Destinations</Link>
                    <Link href="/marketplace" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>Marketplace</Link>
                    <Link href="/blog" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>Blog</Link>
                    <Link href="/about" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>About</Link>
                    <Link href="/contact" onClick={() => setMenuOpen(false)} style={{ color: "var(--brand-charcoal)", fontWeight: "500" }}>Contact</Link>

                    href="https://wa.me/60123700348?text=Hi%20J.%20Inspired%2C%20I'm%20interested%20in%20learning%20more%20about%20your%20experiences."
                    className="btn-primary"
                    style={{ textAlign: "center" }}
            >
                    Talk to Us on WhatsApp
                </a>
            </div>
        </div >
      )
    }
    </nav >
  );
}
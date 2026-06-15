import Link from "next/link";

export default function Footer() {
    return (
        <footer style={{
            background: "var(--brand-charcoal)",
            color: "rgba(255,255,255,0.8)",
            padding: "4rem 1.5rem 2rem"
        }}>
            <div className="container">
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "3rem",
                    marginBottom: "3rem"
                }}>
                    {/* Brand Column */}
                    <div>
                        <div style={{
                            fontFamily: "Georgia, serif",
                            fontSize: "1.5rem",
                            fontWeight: "700",
                            color: "var(--brand-white)",
                            marginBottom: "1rem"
                        }}>
                            J. Inspired
                        </div>
                        <p style={{
                            fontSize: "0.9rem",
                            lineHeight: "1.7",
                            color: "rgba(255,255,255,0.65)",
                            marginBottom: "1.5rem"
                        }}>
                            Curating Transformational Travel Experiences across Malaysia and Southeast Asia.
                        </p>

                        href="https://wa.me/60XXXXXXXXX?text=Hi%20J.%20Inspired%2C%20I'm%20interested%20in%20learning%20more%20about%20your%20experiences."
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            background: "#25D366",
                            color: "white",
                            padding: "0.625rem 1.25rem",
                            borderRadius: "4px",
                            fontSize: "0.9rem",
                            fontWeight: "600",
                            textDecoration: "none"
                        }}
            >
                        WhatsApp Us
                    </a>
                </div>

                {/* Experiences Column */}
                <div>
                    <h4 style={{
                        color: "var(--brand-white)",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: "1.25rem"
                    }}>
                        Experiences
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {[
                            { label: "Health & Wellness", href: "/experiences/wellness" },
                            { label: "Education & Learning", href: "/experiences/education" },
                            { label: "Property Discovery", href: "/experiences/property" },
                            { label: "Eco & Cultural", href: "/experiences/ecotourism" },
                            { label: "Group & Corporate", href: "/experiences/group-travel" },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    color: "rgba(255,255,255,0.65)",
                                    fontSize: "0.9rem",
                                    textDecoration: "none",
                                    transition: "color 0.2s"
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Destinations Column */}
                <div>
                    <h4 style={{
                        color: "var(--brand-white)",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: "1.25rem"
                    }}>
                        Destinations
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {[
                            { label: "Kuala Lumpur", href: "/destinations/kuala-lumpur" },
                            { label: "Penang", href: "/destinations/penang" },
                            { label: "Langkawi", href: "/destinations/langkawi" },
                            { label: "Perak & Ipoh", href: "/destinations/perak-ipoh" },
                            { label: "Sabah", href: "/destinations/sabah" },
                            { label: "Sarawak", href: "/destinations/sarawak" },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    color: "rgba(255,255,255,0.65)",
                                    fontSize: "0.9rem",
                                    textDecoration: "none"
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Company Column */}
                <div>
                    <h4 style={{
                        color: "var(--brand-white)",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: "1.25rem"
                    }}>
                        Company
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {[
                            { label: "About Us", href: "/about" },
                            { label: "How It Works", href: "/about/how-it-works" },
                            { label: "Marketplace", href: "/marketplace" },
                            { label: "Become a Partner", href: "/partners" },
                            { label: "Blog", href: "/blog" },
                            { label: "Contact", href: "/contact" },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    color: "rgba(255,255,255,0.65)",
                                    fontSize: "0.9rem",
                                    textDecoration: "none"
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "2rem",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem"
            }}>
                <p style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.5)",
                    margin: 0
                }}>
                    © {new Date().getFullYear()} J. Inspired. All rights reserved.
                </p>
                <div style={{ display: "flex", gap: "1.5rem" }}>
                    {[
                        { label: "Privacy Policy", href: "/privacy" },
                        { label: "Terms of Use", href: "/terms" },
                    ].map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{
                                color: "rgba(255,255,255,0.5)",
                                fontSize: "0.85rem",
                                textDecoration: "none"
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    </footer >
  );
}
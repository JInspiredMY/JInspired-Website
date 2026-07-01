import Link from "next/link";

const experiences = [
  { label: "Health and Wellness", href: "/experiences/wellness" },
  { label: "Education and Learning", href: "/experiences/education" },
  { label: "Property Discovery", href: "/experiences/property" },
  { label: "Eco and Cultural", href: "/experiences/ecotourism" },
  { label: "Group and Corporate", href: "/experiences/group-travel" },
];

const destinations = [
  { label: "Kuala Lumpur", href: "/destinations/kuala-lumpur" },
  { label: "Penang", href: "/destinations/penang" },
  { label: "Langkawi", href: "/destinations/langkawi" },
  { label: "Sabah", href: "/destinations/sabah" },
  { label: "Sarawak", href: "/destinations/sarawak" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Become a Partner", href: "/partners" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--brand-charcoal)", padding: "4rem 1.5rem 2rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: "1.5rem", fontWeight: 700, color: "white", marginBottom: "1rem" }}>J. Inspired</div>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", marginBottom: "1.5rem" }}>Curating Transformational Travel Experiences across Malaysia.</p>
            <a href="https://wa.me/60XXXXXXXXX" style={{ background: "#25D366", color: "white", padding: "0.5rem 1rem", borderRadius: "4px", textDecoration: "none" }}>WhatsApp Us</a>
          </div>
          <div>
            <h4 style={{ color: "white", fontSize: "0.875rem", textTransform: "uppercase", marginBottom: "1rem" }}>Experiences</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {experiences.map((l) => (<Link key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>{l.label}</Link>))}
            </div>
          </div>
          <div>
            <h4 style={{ color: "white", fontSize: "0.875rem", textTransform: "uppercase", marginBottom: "1rem" }}>Destinations</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {destinations.map((l) => (<Link key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>{l.label}</Link>))}
            </div>
          </div>
          <div>
            <h4 style={{ color: "white", fontSize: "0.875rem", textTransform: "uppercase", marginBottom: "1rem" }}>Company</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {company.map((l) => (<Link key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>{l.label}</Link>))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem" }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>© {year} J. Inspired. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";

const partnerCategories = [
  {
    icon: "🏥",
    title: "Healthcare and Wellness",
    desc: "Hospitals, clinics, wellness retreats, spa operators, traditional healing practitioners, and medical tourism facilitators.",
    examples: ["Private hospitals", "Wellness retreats", "Spa and healing centres", "Medical screening centres"],
  },
  {
    icon: "🎓",
    title: "Education Institutions",
    desc: "Universities, colleges, language schools, professional training centres, and education consultancies serving international students.",
    examples: ["Public and private universities", "Pathway colleges", "Language centres", "Student housing providers"],
  },
  {
    icon: "🏠",
    title: "Property and Lifestyle",
    desc: "Property developers, real estate agencies, MM2H consultants, relocation services, and lifestyle concierge providers.",
    examples: ["Property developers", "Real estate agencies", "MM2H specialists", "Relocation consultants"],
  },
  {
    icon: "🌿",
    title: "Nature, Adventure, Culture and Heritage",
    desc: "Tour operators, nature guides, cultural experience providers, community-based tourism initiatives, and heritage site operators.",
    examples: ["Licensed tour operators", "Nature and wildlife guides", "Cultural experience providers", "Community tourism groups"],
  },
  {
    icon: "🏨",
    title: "Accommodation",
    desc: "Hotels, resorts, boutique stays, serviced apartments, and unique accommodation providers across Malaysia.",
    examples: ["Luxury resorts", "Boutique hotels", "Serviced apartments", "Eco lodges"],
  },
  {
    icon: "🚗",
    title: "Transport and Logistics",
    desc: "Private transfer operators, coach services, ferry and boat operators, airport transfer providers, and ground logistics.",
    examples: ["Airport transfers", "Private coaches", "Ferry operators", "Car rental services"],
  },
];

const benefits = [
  { icon: "🌍", title: "International Reach", desc: "Access international travellers from China, Singapore, the Middle East, South Korea, and beyond who are actively seeking Malaysian experiences." },
  { icon: "📋", title: "Verified Listing", desc: "Your business is verified and listed in the J. Inspired partner directory, giving travellers confidence in your services." },
  { icon: "🤝", title: "Curated Referrals", desc: "We match the right travellers to the right partners. Every referral we send is pre-qualified and aligned with your offering." },
  { icon: "📈", title: "Grow With Us", desc: "As J. Inspired grows its traveller network, your business benefits from increasing exposure and lead volume." },
  { icon: "💬", title: "WhatsApp First", desc: "Simple, fast communication. No complex portals or integrations required in Phase 1. We work the way you work." },
  { icon: "🆓", title: "Free to Join in Phase 1", desc: "Partner listing is complimentary during our Phase 1 launch. We earn only when we successfully refer business to you." },
];

export default function Partners() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Partner With Us</p>
          <h1 className="page-hero-headline">Join Malaysia Leading Inbound Travel Network</h1>
          <p className="page-hero-sub">J. Inspired connects verified Malaysian tourism partners with international travellers seeking transformational experiences. If you deliver exceptional services to visitors, we want to work with you.</p>
          <div style={{marginTop: "2rem"}}>
            <Link href="/partners/join" className="btn-primary">Apply to Become a Partner</Link>
          </div>
        </div>
      </section>

      <section className="partners-benefits-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Partner With J. Inspired</h2>
            <p>We bring international travellers to you — so you can focus on delivering great experiences.</p>
          </div>
          <div className="benefits-grid">
            {benefits.map((b) => (
              <div key={b.title} className="benefit-card">
                <div className="benefit-icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="partner-categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Who We Work With</h2>
            <p>We partner with quality-verified businesses across six categories.</p>
          </div>
          <div className="partner-categories-grid">
            {partnerCategories.map((cat) => (
              <div key={cat.title} className="partner-cat-card">
                <div className="partner-cat-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <ul className="partner-cat-examples">
                  {cat.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="partner-process-section">
        <div className="container">
          <div className="section-header">
            <h2>How the Partner Programme Works</h2>
            <p>Simple, transparent, and built around your success.</p>
          </div>
          <div className="partner-process-grid">
            <div className="partner-process-step">
              <div className="process-number">01</div>
              <h3>Apply Online</h3>
              <p>Complete our partner application form. Tell us about your business, your services, and the types of international travellers you serve.</p>
            </div>
            <div className="partner-process-step">
              <div className="process-number">02</div>
              <h3>Verification Call</h3>
              <p>Our team schedules a brief WhatsApp or video call to learn more about your offering and confirm alignment with J. Inspired standards.</p>
            </div>
            <div className="partner-process-step">
              <div className="process-number">03</div>
              <h3>Partner Onboarding</h3>
              <p>We create your partner profile, document your services and pricing, and prepare your listing for the J. Inspired directory.</p>
            </div>
            <div className="partner-process-step">
              <div className="process-number">04</div>
              <h3>Receive Referrals</h3>
              <p>When we curate a journey that matches your offering, we refer the traveller to you directly. You handle the experience. We handle the curation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="partner-commission-section">
        <div className="container">
          <div className="partner-commission-box">
            <h2>Our Commission Model</h2>
            <p>J. Inspired operates on a referral commission basis. We earn a percentage of confirmed bookings we refer to you — only when business is successfully delivered. There are no upfront fees, no monthly charges, and no lock-in contracts in Phase 1.</p>
            <p>Commission rates are agreed during the onboarding process and vary by service category. We keep our model simple and transparent.</p>
            <Link href="/partners/join" className="btn-primary">Apply to Partner With Us</Link>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Ready to Grow Your International Bookings?</h2>
            <p>Join the J. Inspired partner network and start receiving curated referrals from international travellers.</p>
            <div className="cta-strip-buttons">
              <Link href="/partners/join" className="btn-whatsapp">Apply Now — It is Free</Link>
              <a href="https://wa.me/60123700348" className="btn-outline-white" target="_blank" rel="noopener noreferrer">Ask Us a Question</a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

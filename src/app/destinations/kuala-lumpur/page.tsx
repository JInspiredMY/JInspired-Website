import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🏙️ Kuala Lumpur</p>
          <h1 className="page-hero-headline">Malaysia Capital of Culture, Education and Opportunity</h1>
          <p className="page-hero-sub">Kuala Lumpur is one of Southeast Asia most dynamic and liveable cities. As Malaysia capital, it is home to the country top universities, internationally accredited hospitals, a thriving property market, and a cultural richness that reflects the best of Malay, Chinese, and Indian heritage.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Kuala Lumpur</h2>
                <p>KL offers international travellers an unmatched combination of world-class infrastructure, affordable excellence, and genuine warmth. Whether you are exploring universities for your child, seeking premium healthcare, considering property investment, or simply discovering Malaysia for the first time — Kuala Lumpur is the ideal starting point.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>J. Inspired Experiences in Kuala Lumpur</h2>
                              <div className="experience-card" style={{marginBottom: "1rem"}}>
                <div className="experience-badge badge-education">Education</div>
                <div className="experience-body">
                  <h3>KL University Discovery Tour</h3>
                  <div className="experience-footer">
                    <Link href="/experiences/E001-kl-university-discovery" className="experience-cta">View Experience →</Link>
                  </div>
                </div>
              </div>
              <div className="experience-card" style={{marginBottom: "1rem"}}>
                <div className="experience-badge badge-property">Property</div>
                <div className="experience-body">
                  <h3>KL Property Discovery Tour</h3>
                  <div className="experience-footer">
                    <Link href="/experiences/P001-kl-property-discovery" className="experience-cta">View Experience →</Link>
                  </div>
                </div>
              </div>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>Petronas Twin Towers and KLCC</li>
                  <li>Batu Caves and cultural temples</li>
                  <li>Bukit Bintang entertainment district</li>
                  <li>Central Market and heritage streets</li>
                  <li>Perdana Botanical Garden</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">Capital City</span>
                    <span className="dest-fact-value">Federal Territory</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Population</span>
                    <span className="dest-fact-value">1.8 Million</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Language</span>
                    <span className="dest-fact-value">Malay, English, Mandarin</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Climate</span>
                    <span className="dest-fact-value">Tropical, 26–33°C year-round</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Kuala Lumpur Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Kuala Lumpur.</p>
                <a href="https://wa.me/60123700348" className="btn-whatsapp contact-wa-btn" target="_blank" rel="noopener noreferrer">💬 Chat on WhatsApp</a>
              </div>

              <div className="contact-info-box">
                <h3>All Destinations</h3>
                <div className="contact-pillars">
                  <Link href="/destinations/kuala-lumpur" className="contact-pillar-link">🏙️ Kuala Lumpur</Link>
                  <Link href="/destinations/penang" className="contact-pillar-link">🏛️ Penang</Link>
                  <Link href="/destinations/langkawi" className="contact-pillar-link">🌴 Langkawi</Link>
                  <Link href="/destinations/sabah" className="contact-pillar-link">🦧 Sabah</Link>
                  <Link href="/destinations/sarawak" className="contact-pillar-link">🌿 Sarawak</Link>
                  <Link href="/destinations/cameron-highlands" className="contact-pillar-link">🍵 Cameron Highlands</Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Ready to Explore Kuala Lumpur?</h2>
            <p>Let us curate your perfect Kuala Lumpur experience — from arrival to departure.</p>
            <div className="cta-strip-buttons">
              <Link href="/contact" className="btn-whatsapp">Start Planning</Link>
              <Link href="/experiences" className="btn-outline-white">View All Experiences</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

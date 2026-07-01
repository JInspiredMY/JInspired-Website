import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🏛️ Penang</p>
          <h1 className="page-hero-headline">Heritage, Wellness and World-Class Healthcare</h1>
          <p className="page-hero-sub">Penang is consistently ranked among Asia top medical tourism destinations. Its internationally accredited private hospitals offer executive health screenings, specialist consultations, and surgical procedures at a fraction of Western prices — all within one of the world most beautiful UNESCO heritage cities.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Penang</h2>
                <p>Penang combines medical excellence with cultural richness in a way no other Malaysian destination can match. Travellers come for the healthcare and stay for the food, heritage, and warmth of the island.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>J. Inspired Experiences in Penang</h2>
                              <div className="experience-card" style={{marginBottom: "1rem"}}>
                <div className="experience-badge badge-wellness">Health</div>
                <div className="experience-body">
                  <h3>Penang Health Screening Journey</h3>
                  <div className="experience-footer">
                    <Link href="/experiences/W002-penang-health-screening" className="experience-cta">View Experience →</Link>
                  </div>
                </div>
              </div>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>Georgetown UNESCO World Heritage Site</li>
                  <li>Penang Hill and nature reserves</li>
                  <li>Street art and heritage trails</li>
                  <li>Clan jetties and waterfront</li>
                  <li>Penang National Park</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">State</span>
                    <span className="dest-fact-value">Penang</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Main City</span>
                    <span className="dest-fact-value">Georgetown</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Language</span>
                    <span className="dest-fact-value">Malay, English, Hokkien</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Known For</span>
                    <span className="dest-fact-value">Medical tourism, food, heritage</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Penang Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Penang.</p>
                <a href="https://wa.me/60XXXXXXXXX" className="btn-whatsapp contact-wa-btn" target="_blank" rel="noopener noreferrer">💬 Chat on WhatsApp</a>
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
            <h2>Ready to Explore Penang?</h2>
            <p>Let us curate your perfect Penang experience — from arrival to departure.</p>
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

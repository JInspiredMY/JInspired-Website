import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🌴 Langkawi</p>
          <h1 className="page-hero-headline">Island Retreats, Nature Immersion and Wellness Escapes</h1>
          <p className="page-hero-sub">Langkawi is a UNESCO Global Geopark and duty-free archipelago of 99 islands off the northwest coast of Peninsular Malaysia. It is home to some of Malaysia most luxurious wellness retreats, pristine mangrove forests, and traditional healing traditions rooted in Malay culture.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Langkawi</h2>
                <p>Langkawi offers something increasingly rare — genuine tranquility combined with world-class wellness. The island is perfect for travellers seeking healing, reflection, and reconnection with nature.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>J. Inspired Experiences in Langkawi</h2>
                              <div className="experience-card" style={{marginBottom: "1rem"}}>
                <div className="experience-badge badge-wellness">Wellness</div>
                <div className="experience-body">
                  <h3>Langkawi Wellness Retreat</h3>
                  <div className="experience-footer">
                    <Link href="/experiences/W001-langkawi-wellness-retreat" className="experience-cta">View Experience →</Link>
                  </div>
                </div>
              </div>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>Langkawi Sky Bridge and cable car</li>
                  <li>Kilim Karst Geoforest Park</li>
                  <li>Datai Bay nature reserve</li>
                  <li>Traditional Malay healing centres</li>
                  <li>Duty-free shopping and island beaches</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Northwest Peninsular Malaysia</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Islands</span>
                    <span className="dest-fact-value">99 islands</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Status</span>
                    <span className="dest-fact-value">UNESCO Global Geopark</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Known For</span>
                    <span className="dest-fact-value">Wellness, nature, duty-free</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Langkawi Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Langkawi.</p>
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
            <h2>Ready to Explore Langkawi?</h2>
            <p>Let us curate your perfect Langkawi experience — from arrival to departure.</p>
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

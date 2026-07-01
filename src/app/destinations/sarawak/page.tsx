import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🌿 Sarawak</p>
          <h1 className="page-hero-headline">Indigenous Culture and Rainforest Exploration</h1>
          <p className="page-hero-sub">Sarawak is Malaysian Borneo most diverse state, home to over 40 ethnic groups, ancient rainforests, and some of the world most spectacular cave systems. It offers travellers a rare opportunity to experience living indigenous culture alongside untouched natural wonders.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Sarawak</h2>
                <p>Sarawak is for travellers who want depth — cultural immersion, ancient forests, and experiences that challenge and expand their worldview. It is authentic eco-cultural tourism at its finest.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>Experiences Coming Soon</h2>
                <p>We are currently curating experiences for Sarawak. Contact us to discuss a custom journey.</p>
                <Link href="/contact" className="btn-primary" style={{display: "inline-block", marginTop: "1rem"}}>Enquire About Sarawak</Link>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>Mulu Caves and UNESCO World Heritage Park</li>
                  <li>Bako National Park proboscis monkeys</li>
                  <li>Sarawak Cultural Village</li>
                  <li>Iban longhouse stays</li>
                  <li>Kuching waterfront and heritage district</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Northwest Borneo</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Capital</span>
                    <span className="dest-fact-value">Kuching</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Language</span>
                    <span className="dest-fact-value">Malay, Iban, English</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Known For</span>
                    <span className="dest-fact-value">Indigenous culture, caves, rainforest</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Sarawak Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Sarawak.</p>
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
            <h2>Ready to Explore Sarawak?</h2>
            <p>Let us curate your perfect Sarawak experience — from arrival to departure.</p>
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

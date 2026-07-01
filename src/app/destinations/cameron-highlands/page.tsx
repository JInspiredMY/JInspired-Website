import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🍵 Cameron Highlands</p>
          <h1 className="page-hero-headline">Cool Highlands, Tea Estates and Nature Escapes</h1>
          <p className="page-hero-sub">Perched at 1,500 metres above sea level, Cameron Highlands offers a refreshing escape from Malaysia tropical heat. Famous for its sprawling tea estates, strawberry farms, mossy forests, and cool mountain air, it is a beloved retreat for wellness seekers and nature lovers.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Cameron Highlands</h2>
                <p>Cameron Highlands provides a gentle, restorative experience that appeals to travellers seeking calm, clean air, and natural beauty. It is the perfect complement to a longer Malaysia itinerary.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>Experiences Coming Soon</h2>
                <p>We are currently curating experiences for Cameron Highlands. Contact us to discuss a custom journey.</p>
                <Link href="/contact" className="btn-primary" style={{display: "inline-block", marginTop: "1rem"}}>Enquire About Cameron Highlands</Link>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>BOH Sungai Palas Tea Estate</li>
                  <li>Mossy Forest nature walk on Mount Brinchang</li>
                  <li>Strawberry and vegetable farm visits</li>
                  <li>Cameron Highlands butterfly farm</li>
                  <li>Cool climate retreat stays</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">State</span>
                    <span className="dest-fact-value">Pahang</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Altitude</span>
                    <span className="dest-fact-value">1,100 to 1,800 metres</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Climate</span>
                    <span className="dest-fact-value">Cool, 15–25°C</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Known For</span>
                    <span className="dest-fact-value">Tea estates, nature, wellness retreats</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Cameron Highlands Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Cameron Highlands.</p>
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
            <h2>Ready to Explore Cameron Highlands?</h2>
            <p>Let us curate your perfect Cameron Highlands experience — from arrival to departure.</p>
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

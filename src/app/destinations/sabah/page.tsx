import Link from "next/link";

export default function DestinationPage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">🦧 Sabah</p>
          <h1 className="page-hero-headline">Adventure, Biodiversity and Eco-Tourism</h1>
          <p className="page-hero-sub">Sabah, on the northern tip of Borneo, is one of the world great eco-tourism destinations. It is home to Mount Kinabalu — Southeast Asia highest peak — as well as the Kinabatangan River, Sipadan Island, and some of the most biodiverse rainforests on the planet.</p>
        </div>
      </section>

      <section className="dest-detail-section">
        <div className="container">
          <div className="dest-detail-grid">

            <div className="dest-detail-main">
              <div className="dest-why-box">
                <h2>Why Visit Sabah</h2>
                <p>For travellers seeking a profound connection with nature, wildlife, and indigenous culture, Sabah offers experiences that exist nowhere else. This is eco-tourism at its most authentic and breathtaking.</p>
              </div>

              <div className="dest-experiences-box">
                <h2>Experiences Coming Soon</h2>
                <p>We are currently curating experiences for Sabah. Contact us to discuss a custom journey.</p>
                <Link href="/contact" className="btn-primary" style={{display: "inline-block", marginTop: "1rem"}}>Enquire About Sabah</Link>
              </div>

              <div className="dest-highlights-box">
                <h2>Highlights and Attractions</h2>
                <ul className="dest-highlights-list">
                                    <li>Mount Kinabalu and Kinabalu Park</li>
                  <li>Sepilok Orang-Utan Rehabilitation Centre</li>
                  <li>Kinabatangan River wildlife cruises</li>
                  <li>Sipadan Island world-class diving</li>
                  <li>Monsopiad Cultural Village</li>
                </ul>
              </div>
            </div>

            <div className="dest-detail-sidebar">
              <div className="contact-info-box">
                <h3>Destination Facts</h3>
                <div className="dest-facts">
                                    <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Northern Borneo</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Capital</span>
                    <span className="dest-fact-value">Kota Kinabalu</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Language</span>
                    <span className="dest-fact-value">Malay, Kadazan-Dusun, English</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Known For</span>
                    <span className="dest-fact-value">Wildlife, diving, trekking</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Plan Your Sabah Journey</h3>
                <p>Tell us what you are looking for and we will curate the right experience for your visit to Sabah.</p>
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
            <h2>Ready to Explore Sabah?</h2>
            <p>Let us curate your perfect Sabah experience — from arrival to departure.</p>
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

import Link from "next/link";

export default function ExperiencePage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">P001 · Property and Lifestyle Discovery</p>
          <h1 className="page-hero-headline">KL Property Discovery Tour</h1>
          <p className="page-hero-sub">Curated Property Investment Tour in Kuala Lumpur</p>
          <div className="exp-hero-meta">
            <span>📍 Kuala Lumpur</span>
            <span>⏱ 4 Days / 3 Nights</span>
            <span>👥 1 to 4 Persons</span>
          </div>
        </div>
      </section>

      <section className="exp-detail-section">
        <div className="container">
          <div className="exp-detail-grid">

            <div className="exp-detail-main">

              <div className="exp-detail-box">
                <h2>About This Experience</h2>
                <p>Kuala Lumpur remains one of Asia most compelling property investment destinations — offering high-quality developments at accessible price points, a stable legal framework for foreign ownership, and a lifestyle that consistently ranks among Asia most liveable. This curated tour gives international investors a structured, expert-guided introduction to the KL property market.</p>
              </div>

              <div className="exp-detail-box">
                <h2>Experience Highlights</h2>
                <ul className="exp-detail-highlights">
                  <li>Developer showroom and site visits</li>
                  <li>Legal briefing on foreign property ownership in Malaysia</li>
                  <li>Financial and mortgage consultation</li>
                  <li>MM2H programme eligibility assessment</li>
                  <li>KL lifestyle area orientation tours</li>
                  <li>Investment strategy consultation</li>
                  <li>Property investment debrief and report</li>
                </ul>
              </div>

              <div className="exp-detail-box">
                <h2>Itinerary Overview</h2>
                <div className="exp-itinerary">
                  <div className="itin-item">
                    <div className="itin-day">Day 1</div>
                    <div className="itin-content">
                      <h4>Arrival and Market Overview</h4>
                      <p>Airport transfer, hotel check-in, KL property market overview briefing with investment consultant.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 2</div>
                    <div className="itin-content">
                      <h4>Developer Site Visits</h4>
                      <p>Morning visits to 2 to 3 developer showrooms in KLCC and Bukit Bintang, afternoon visits in Mont Kiara and Bangsar South, evening legal briefing.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 3</div>
                    <div className="itin-content">
                      <h4>Lifestyle and Finance</h4>
                      <p>KL lifestyle area tours including Damansara and Desa ParkCity, financial and mortgage consultation, MM2H programme briefing.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 4</div>
                    <div className="itin-content">
                      <h4>Debrief and Departure</h4>
                      <p>Investment strategy debrief session, property report handover, hotel checkout, airport transfer.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="exp-includes-grid">
                <div className="exp-detail-box">
                  <h2>What is Included</h2>
                  <ul className="exp-includes-list exp-includes">
                    <li>Airport transfers</li>
                    <li>3 nights hotel accommodation</li>
                    <li>All developer visit arrangements</li>
                    <li>Legal briefing session</li>
                    <li>Financial consultation</li>
                    <li>MM2H programme briefing</li>
                    <li>KL lifestyle area tours</li>
                    <li>Investment debrief and report</li>
                  </ul>
                </div>
                <div className="exp-detail-box">
                  <h2>Not Included</h2>
                  <ul className="exp-includes-list exp-excludes">
                    <li>International flights</li>
                    <li>Travel insurance</li>
                    <li>Personal expenses</li>
                    <li>Legal fees</li>
                    <li>Property purchase costs</li>
                  </ul>
                </div>
              </div>

            </div>

            <div className="exp-detail-sidebar">

              <div className="exp-enquiry-box">
                <h3>Enquire About This Experience</h3>
                <p className="exp-price-note">Pricing available on enquiry</p>
                <p>Contact us to receive full pricing, availability, and a customised proposal for your group.</p>
                <a href="https://wa.me/60XXXXXXXXX?text=Hi%20J.%20Inspired!%20I%20am%20interested%20in%20the%20KL%20Property%20Discovery%20Tour%20experience." className="btn-whatsapp exp-enquiry-wa" target="_blank" rel="noopener noreferrer">💬 Enquire on WhatsApp</a>
                <Link href="/contact" className="btn-outline exp-enquiry-form">Send an Enquiry Form</Link>
              </div>

              <div className="contact-info-box">
                <h3>Quick Facts</h3>
                <div className="dest-facts">
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Experience ID</span>
                    <span className="dest-fact-value">P001</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Duration</span>
                    <span className="dest-fact-value">4 Days / 3 Nights</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Group Size</span>
                    <span className="dest-fact-value">1 to 4 Persons</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Kuala Lumpur</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Pillar</span>
                    <span className="dest-fact-value">Property and Lifestyle Discovery</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Destination Guide</h3>
                <p>Learn more about Kuala Lumpur before you travel.</p>
                <Link href="/destinations/kuala-lumpur" className="btn-outline" style={{display: "inline-block", marginTop: "0.75rem"}}>Explore Kuala Lumpur</Link>
              </div>

              <div className="contact-info-box">
                <h3>All Experiences</h3>
                <div className="contact-pillars">
                  <Link href="/experiences/W001-langkawi-wellness-retreat" className="contact-pillar-link">🌿 Langkawi Wellness Retreat</Link>
                  <Link href="/experiences/W002-penang-health-screening" className="contact-pillar-link">🏥 Penang Health Screening</Link>
                  <Link href="/experiences/E001-kl-university-discovery" className="contact-pillar-link">📚 KL University Discovery</Link>
                  <Link href="/experiences/P001-kl-property-discovery" className="contact-pillar-link">🏡 KL Property Discovery</Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Ready to Book This Experience?</h2>
            <p>Contact our team for pricing, availability, and a personalised proposal.</p>
            <div className="cta-strip-buttons">
              <a href="https://wa.me/60XXXXXXXXX" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
              <Link href="/experiences" className="btn-outline-white">View All Experiences</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

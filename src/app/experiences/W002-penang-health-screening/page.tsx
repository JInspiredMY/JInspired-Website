import Link from "next/link";

export default function ExperiencePage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">W002 · Health and Wellness</p>
          <h1 className="page-hero-headline">Penang Health Screening Journey</h1>
          <p className="page-hero-sub">Comprehensive Executive Health Screening in Malaysia</p>
          <div className="exp-hero-meta">
            <span>📍 Penang</span>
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
                <p>This journey pairs an executive health screening at a licensed partner hospital in Penang with a curated heritage and culinary experience in Georgetown, a UNESCO World Heritage city. J. Inspired arranges your travel, accommodation, transfers and itinerary. All screening, consultations and medical advice are provided by the partner hospital and its doctors, who set the clinical scope.</p>
              </div>

              <div className="exp-detail-box">
                <h2>Experience Highlights</h2>
                <ul className="exp-detail-highlights">
                  <li>Executive health screening arranged with a licensed partner hospital</li>
                  <li>Screening, consultation and results review delivered by the hospital</li>
                  <li>Georgetown UNESCO heritage walking tour</li>
                  <li>Penang culinary discovery experience</li>
                  <li>Accommodation in Georgetown heritage hotel</li>
                  <li>Airport and screening-day transfers included</li>
                </ul>
              </div>

              <div className="exp-detail-box">
                <h2>Itinerary Overview</h2>
                <div className="exp-itinerary">
                  <div className="itin-item">
                    <div className="itin-day">Day 1</div>
                    <div className="itin-content">
                      <h4>Arrival and Preparation</h4>
                      <p>Airport transfer, hotel check-in, pre-screening briefing, light dinner at Georgetown heritage restaurant.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 2</div>
                    <div className="itin-content">
                      <h4>Health Screening Day</h4>
                      <p>Executive health screening at the partner hospital. The hospital confirms the screening package, tests and results review with you before travel. J. Inspired handles transfers and scheduling.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 3</div>
                    <div className="itin-content">
                      <h4>Heritage and Culture</h4>
                      <p>Georgetown heritage walking tour, Penang street art discovery, culinary tour of Penang famous hawker food.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 4</div>
                    <div className="itin-content">
                      <h4>Departure</h4>
                      <p>Breakfast, final hotel checkout, airport transfer.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="exp-includes-grid">
                <div className="exp-detail-box">
                  <h2>What is Included</h2>
                  <ul className="exp-includes-list exp-includes">
                    <li>Airport and screening-day transfers</li>
                    <li>3 nights heritage hotel accommodation</li>
                    <li>Coordination of your screening appointment with the partner hospital</li>
                    <li>Georgetown heritage tour</li>
                    <li>Penang culinary experience</li>
                  </ul>
                </div>
                <div className="exp-detail-box">
                  <h2>Not Included</h2>
                  <ul className="exp-includes-list exp-excludes">
                    <li>International flights</li>
                    <li>Travel insurance</li>
                    <li>Personal expenses</li>
                    <li>Hospital screening and consultation fees (quoted by the partner hospital)</li>
                    <li>Additional specialist treatments</li>
                    <li>Medications</li>
                  </ul>
                </div>
              </div>

              <div className="exp-detail-box">
                <h2>Important</h2>
                <p>J. Inspired is a travel curator, not a healthcare provider. We do not provide medical advice, diagnosis or treatment. Screening scope, results and any follow-up care are the responsibility of the licensed partner hospital. Please speak to your own doctor before travelling for a health screening.</p>
              </div>

            </div>

            <div className="exp-detail-sidebar">

              <div className="exp-enquiry-box">
                <h3>Enquire About This Experience</h3>
                <p className="exp-price-note">Pricing available on enquiry</p>
                <p>Contact us to receive full pricing, availability, and a customised proposal for your group.</p>
                <a href="https://wa.me/60123700348?text=Hi%20J.%20Inspired!%20I%20am%20interested%20in%20the%20Penang%20Health%20Screening%20Journey%20experience." className="btn-whatsapp exp-enquiry-wa" target="_blank" rel="noopener noreferrer">💬 Enquire on WhatsApp</a>
                <Link href="/contact" className="btn-outline exp-enquiry-form">Send an Enquiry Form</Link>
              </div>

              <div className="contact-info-box">
                <h3>Quick Facts</h3>
                <div className="dest-facts">
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Experience ID</span>
                    <span className="dest-fact-value">W002</span>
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
                    <span className="dest-fact-value">Penang</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Pillar</span>
                    <span className="dest-fact-value">Health and Wellness</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Destination Guide</h3>
                <p>Learn more about Penang before you travel.</p>
                <Link href="/destinations/penang" className="btn-outline" style={{display: "inline-block", marginTop: "0.75rem"}}>Explore Penang</Link>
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
              <a href="https://wa.me/60123700348" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
              <Link href="/experiences" className="btn-outline-white">View All Experiences</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

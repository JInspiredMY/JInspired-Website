import Link from "next/link";

export default function ExperiencePage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">W001 · Health and Wellness</p>
          <h1 className="page-hero-headline">Langkawi Wellness Retreat</h1>
          <p className="page-hero-sub">A 7-Day Transformational Wellness Journey</p>
          <div className="exp-hero-meta">
            <span>📍 Langkawi, Kedah</span>
            <span>⏱ 7 Days / 6 Nights</span>
            <span>👥 1 to 8 Persons</span>
          </div>
        </div>
      </section>

      <section className="exp-detail-section">
        <div className="container">
          <div className="exp-detail-grid">

            <div className="exp-detail-main">

              <div className="exp-detail-box">
                <h2>About This Experience</h2>
                <p>Escape to the jewel of Kedah for a transformational wellness journey that combines traditional Malay healing traditions, luxury spa therapies, daily yoga and meditation, and the healing power of island nature. Langkawi is a UNESCO Global Geopark — and the perfect setting for a genuine wellness reset.</p>
              </div>

              <div className="exp-detail-box">
                <h2>Experience Highlights</h2>
                <ul className="exp-detail-highlights">
                  <li>Daily yoga and guided meditation sessions</li>
                  <li>Traditional Malay healing and herbal therapies</li>
                  <li>Luxury spa treatments at award-winning retreat</li>
                  <li>Mangrove kayaking and Geopark nature immersion</li>
                  <li>Nutritional wellness cuisine throughout</li>
                  <li>Sunset island boat tour</li>
                  <li>Personal wellness consultation and health assessment</li>
                </ul>
              </div>

              <div className="exp-detail-box">
                <h2>Itinerary Overview</h2>
                <div className="exp-itinerary">
                  <div className="itin-item">
                    <div className="itin-day">Day 1</div>
                    <div className="itin-content">
                      <h4>Arrival and Welcome</h4>
                      <p>Airport transfer, resort check-in, welcome consultation, evening meditation and traditional herbal welcome drink.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 2</div>
                    <div className="itin-content">
                      <h4>Healing Foundations</h4>
                      <p>Morning yoga, traditional Malay massage therapy, afternoon Geopark nature walk, evening wellness talk.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 3</div>
                    <div className="itin-content">
                      <h4>Deep Restoration</h4>
                      <p>Sunrise meditation, full-day spa immersion including body scrub, wrap, and signature massage therapies.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 4</div>
                    <div className="itin-content">
                      <h4>Nature and Mindfulness</h4>
                      <p>Mangrove kayaking through Kilim Geoforest, afternoon reflection session, sound healing evening.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 5</div>
                    <div className="itin-content">
                      <h4>Traditional Healing</h4>
                      <p>Full Malay traditional healing session, herbal steam bath, personal health consultation, free afternoon.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 6</div>
                    <div className="itin-content">
                      <h4>Island Immersion</h4>
                      <p>Sunrise beach walk, island boat tour at sunset, farewell wellness dinner.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 7</div>
                    <div className="itin-content">
                      <h4>Departure</h4>
                      <p>Morning yoga, checkout, airport transfer.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="exp-includes-grid">
                <div className="exp-detail-box">
                  <h2>What is Included</h2>
                  <ul className="exp-includes-list exp-includes">
                    <li>Airport transfers</li>
                    <li>6 nights accommodation at wellness resort</li>
                    <li>Daily yoga and meditation</li>
                    <li>3 spa therapy sessions</li>
                    <li>Traditional healing session</li>
                    <li>All wellness meals</li>
                    <li>Geopark nature tour</li>
                    <li>Island boat tour</li>
                    <li>Personal wellness consultation</li>
                  </ul>
                </div>
                <div className="exp-detail-box">
                  <h2>Not Included</h2>
                  <ul className="exp-includes-list exp-excludes">
                    <li>International flights</li>
                    <li>Travel insurance</li>
                    <li>Personal expenses</li>
                    <li>Additional spa treatments</li>
                  </ul>
                </div>
              </div>

            </div>

            <div className="exp-detail-sidebar">

              <div className="exp-enquiry-box">
                <h3>Enquire About This Experience</h3>
                <p className="exp-price-note">Pricing available on enquiry</p>
                <p>Contact us to receive full pricing, availability, and a customised proposal for your group.</p>
                <a href="https://wa.me/60XXXXXXXXX?text=Hi%20J.%20Inspired!%20I%20am%20interested%20in%20the%20Langkawi%20Wellness%20Retreat%20experience." className="btn-whatsapp exp-enquiry-wa" target="_blank" rel="noopener noreferrer">💬 Enquire on WhatsApp</a>
                <Link href="/contact" className="btn-outline exp-enquiry-form">Send an Enquiry Form</Link>
              </div>

              <div className="contact-info-box">
                <h3>Quick Facts</h3>
                <div className="dest-facts">
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Experience ID</span>
                    <span className="dest-fact-value">W001</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Duration</span>
                    <span className="dest-fact-value">7 Days / 6 Nights</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Group Size</span>
                    <span className="dest-fact-value">1 to 8 Persons</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Langkawi, Kedah</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Pillar</span>
                    <span className="dest-fact-value">Health and Wellness</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <h3>Destination Guide</h3>
                <p>Learn more about Langkawi before you travel.</p>
                <Link href="/destinations/langkawi" className="btn-outline" style={{display: "inline-block", marginTop: "0.75rem"}}>Explore Langkawi</Link>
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

import Link from "next/link";

export default function ExperiencePage() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">E001 · Education and Experiential Learning</p>
          <h1 className="page-hero-headline">KL University Discovery Tour</h1>
          <p className="page-hero-sub">Guided Campus Visits and Academic Consultations in Kuala Lumpur</p>
          <div className="exp-hero-meta">
            <span>📍 Kuala Lumpur</span>
            <span>⏱ 5 Days / 4 Nights</span>
            <span>👥 1 to 6 Persons</span>
          </div>
        </div>
      </section>

      <section className="exp-detail-section">
        <div className="container">
          <div className="exp-detail-grid">

            <div className="exp-detail-main">

              <div className="exp-detail-box">
                <h2>About This Experience</h2>
                <p>Malaysia is home to over 500 higher education institutions and is one of Asia fastest-growing study destinations. This curated university discovery tour gives prospective international students and their families a genuine, guided experience of Kuala Lumpur top universities — including campus tours, academic advisor meetings, student life immersion, and scholarship briefings.</p>
              </div>

              <div className="exp-detail-box">
                <h2>Experience Highlights</h2>
                <ul className="exp-detail-highlights">
                  <li>Guided tours of 4 to 6 top KL universities</li>
                  <li>Academic advisor and admissions consultations</li>
                  <li>Student life and campus facilities immersion</li>
                  <li>Scholarship and intake briefings</li>
                  <li>Student accommodation site visits</li>
                  <li>KL city orientation and lifestyle tour</li>
                  <li>Education consultant debrief session</li>
                </ul>
              </div>

              <div className="exp-detail-box">
                <h2>Itinerary Overview</h2>
                <div className="exp-itinerary">
                  <div className="itin-item">
                    <div className="itin-day">Day 1</div>
                    <div className="itin-content">
                      <h4>Arrival and Orientation</h4>
                      <p>Airport transfer, hotel check-in, KL orientation briefing, welcome dinner and programme overview.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 2</div>
                    <div className="itin-content">
                      <h4>University Visits North</h4>
                      <p>Morning campus tour at University Malaya or UiTM, afternoon visit to HELP University or Taylor University, evening student life session.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 3</div>
                    <div className="itin-content">
                      <h4>University Visits Central</h4>
                      <p>Morning campus tour at Sunway University or Monash Malaysia, afternoon INTI or UCSI, scholarship briefing session.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 4</div>
                    <div className="itin-content">
                      <h4>Campus Deep Dive and Lifestyle</h4>
                      <p>Selected campus revisit, student accommodation tour, KL city lifestyle and transport orientation, education consultant debrief.</p>
                    </div>
                  </div>
                  <div className="itin-item">
                    <div className="itin-day">Day 5</div>
                    <div className="itin-content">
                      <h4>Departure</h4>
                      <p>Final Q&A session, hotel checkout, airport transfer.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="exp-includes-grid">
                <div className="exp-detail-box">
                  <h2>What is Included</h2>
                  <ul className="exp-includes-list exp-includes">
                    <li>Airport transfers</li>
                    <li>4 nights hotel accommodation</li>
                    <li>All university campus tour arrangements</li>
                    <li>Academic consultation sessions</li>
                    <li>Education consultant debrief</li>
                    <li>KL city orientation</li>
                    <li>Student accommodation visits</li>
                    <li>Daily breakfast</li>
                  </ul>
                </div>
                <div className="exp-detail-box">
                  <h2>Not Included</h2>
                  <ul className="exp-includes-list exp-excludes">
                    <li>International flights</li>
                    <li>Travel insurance</li>
                    <li>Personal expenses</li>
                    <li>University application fees</li>
                    <li>Lunch and dinner (except welcome dinner)</li>
                  </ul>
                </div>
              </div>

            </div>

            <div className="exp-detail-sidebar">

              <div className="exp-enquiry-box">
                <h3>Enquire About This Experience</h3>
                <p className="exp-price-note">Pricing available on enquiry</p>
                <p>Contact us to receive full pricing, availability, and a customised proposal for your group.</p>
                <a href="https://wa.me/60123700348?text=Hi%20J.%20Inspired!%20I%20am%20interested%20in%20the%20KL%20University%20Discovery%20Tour%20experience." className="btn-whatsapp exp-enquiry-wa" target="_blank" rel="noopener noreferrer">💬 Enquire on WhatsApp</a>
                <Link href="/contact" className="btn-outline exp-enquiry-form">Send an Enquiry Form</Link>
              </div>

              <div className="contact-info-box">
                <h3>Quick Facts</h3>
                <div className="dest-facts">
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Experience ID</span>
                    <span className="dest-fact-value">E001</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Duration</span>
                    <span className="dest-fact-value">5 Days / 4 Nights</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Group Size</span>
                    <span className="dest-fact-value">1 to 6 Persons</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Location</span>
                    <span className="dest-fact-value">Kuala Lumpur</span>
                  </div>
                  <div className="dest-fact-item">
                    <span className="dest-fact-label">Pillar</span>
                    <span className="dest-fact-value">Education and Experiential Learning</span>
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
              <a href="https://wa.me/60123700348" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
              <Link href="/experiences" className="btn-outline-white">View All Experiences</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

import Link from "next/link";

export default function About() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Who We Are</p>
          <h1 className="page-hero-headline">Malaysia Through the Eyes of Those Who Know It Best</h1>
          <p className="page-hero-sub">J. Inspired is a curated inbound travel experience company built for international travellers who want more than a standard holiday. We connect people with transformational experiences across health, education, property, and culture.</p>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <div className="about-mission-grid">
            <div className="about-mission-text">
              <h2>Our Mission</h2>
              <p>To make Malaysia accessible, meaningful, and transformational for every international traveller who arrives with purpose — whether they are seeking healing, learning, investing, or simply discovering what this remarkable country has to offer.</p>
              <p>We believe the best travel experiences are not found in a catalogue. They are built through relationships, local knowledge, and a genuine understanding of what each traveller is trying to achieve.</p>
              <p>That is why every J. Inspired journey is personally curated — not templated.</p>
            </div>
            <div className="about-mission-values">
              <div className="value-card">
                <span className="value-icon">🤝</span>
                <h3>Trust First</h3>
                <p>We earn trust before we earn revenue. Every recommendation we make is one we would make to a friend.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🎯</span>
                <h3>Purpose-Driven</h3>
                <p>Every journey we curate has a clear intention behind it — healing, learning, discovery, or investment.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🌿</span>
                <h3>Malaysia First</h3>
                <p>We are proud advocates for Malaysia as a world-class destination for transformation and lifestyle.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🔗</span>
                <h3>Partnership</h3>
                <p>We grow through collaboration — with partners, communities, and the travellers we serve.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-pillars">
        <div className="container">
          <div className="section-header">
            <h2>What We Curate</h2>
            <p>Four distinct journey pillars. One trusted curator.</p>
          </div>
          <div className="about-pillars-grid">
            <div className="about-pillar-item">
              <div className="about-pillar-number">01</div>
              <h3>Health and Wellness Tourism</h3>
              <p>Medical wellness retreats, health screening journeys, traditional healing experiences, and spa immersions across Malaysia leading wellness destinations including Langkawi, Penang, and the Cameron Highlands.</p>
            </div>
            <div className="about-pillar-item">
              <div className="about-pillar-number">02</div>
              <h3>Education and Experiential Learning</h3>
              <p>University discovery tours, student campus visits, academic consultations, and education mobility programmes designed for international students and families exploring Malaysia as a study destination.</p>
            </div>
            <div className="about-pillar-item">
              <div className="about-pillar-number">03</div>
              <h3>Property and Lifestyle Discovery</h3>
              <p>Curated property investment tours, developer briefings, MM2H programme guidance, and lifestyle integration consultations for international investors and lifestyle migrants considering Malaysia.</p>
            </div>
            <div className="about-pillar-item">
              <div className="about-pillar-number">04</div>
              <h3>Eco and Cultural Tourism</h3>
              <p>Authentic cultural immersions, community-based tourism experiences, rainforest and biodiversity expeditions, and heritage explorations across Peninsular Malaysia, Sabah, and Sarawak.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-why">
        <div className="container">
          <div className="section-header">
            <h2>Why J. Inspired</h2>
            <p>What makes us different from a standard travel agent or OTA.</p>
          </div>
          <div className="why-grid">
            <div className="why-item">
              <h3>We Are Curators, Not Aggregators</h3>
              <p>We do not list every option available. We select the right option for you based on your goals, timeline, and budget. Quality over quantity, always.</p>
            </div>
            <div className="why-item">
              <h3>We Know Our Partners</h3>
              <p>Every partner in the J. Inspired network has been verified and selected based on quality, reliability, and alignment with our traveller experience standards.</p>
            </div>
            <div className="why-item">
              <h3>We Stay With You</h3>
              <p>Our support does not end when your flight lands. We are available before, during, and after your Malaysia experience to ensure everything goes as planned.</p>
            </div>
            <div className="why-item">
              <h3>We Speak Your Language</h3>
              <p>Not just literally — we understand what international travellers need when navigating a new country. We bridge the gap between expectation and reality.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-malaysia">
        <div className="container">
          <div className="about-malaysia-content">
            <h2>Why Malaysia</h2>
            <p>Malaysia is one of Southeast Asia most underrated destinations for transformational travel. It offers world-class healthcare at a fraction of Western prices, a thriving international education sector, a stable and welcoming environment for property investment, and a richness of culture, nature, and cuisine that few countries can match.</p>
            <p>It is a country where you can receive executive health screening in an internationally accredited hospital in the morning, explore a UNESCO World Heritage street in the afternoon, and dine on some of the world best food in the evening — all within one city.</p>
            <p>J. Inspired exists to help international travellers discover this potential — and to make the most of it.</p>
            <div className="malaysia-stats">
              <div className="stat-item">
                <div className="stat-number">13</div>
                <div className="stat-label">States and Federal Territories</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">20+</div>
                <div className="stat-label">Internationally Accredited Hospitals</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Higher Education Institutions</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">Top 10</div>
                <div className="stat-label">Global Medical Tourism Destination</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Ready to Plan Your Malaysia Journey?</h2>
            <p>Tell us what you are looking for and we will curate the right experience for you.</p>
            <div className="cta-strip-buttons">
              <a href="https://wa.me/60XXXXXXXXX" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
              <Link href="/contact" className="btn-outline-white">Send Us an Enquiry</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

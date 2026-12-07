import Link from "next/link";

export default function Home() {
  return (
    <main>

      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <p className="hero-eyebrow">Malaysia Inbound Travel Curator</p>
            <h1 className="hero-headline">Discover Transformational Experiences in Malaysia</h1>
            <p className="hero-subheadline">Curated journeys across health and wellness, education, property and lifestyle, nature and adventure, and culture and heritage — designed for international travellers seeking more than a holiday.</p>
            <div className="hero-ctas">
              <Link href="/experiences" className="btn-primary">Explore Experiences</Link>
              <a href="https://wa.me/60123700348" className="btn-secondary" target="_blank" rel="noopener noreferrer">Talk to Us on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="pillars-section">
        <div className="container">
          <div className="section-header">
            <h2>Five Journeys. One Destination.</h2>
            <p>Every J. Inspired experience is built around one of five transformational pillars.</p>
          </div>
          <div className="pillars-grid">
            <Link href="/experiences?pillar=wellness" className="pillar-card">
              <div className="pillar-icon">🌿</div>
              <h3>Heal</h3>
              <p>Health &amp; Wellness Tourism</p>
              <span className="pillar-link">Explore Wellness</span>
            </Link>
            <Link href="/experiences?pillar=education" className="pillar-card">
              <div className="pillar-icon">📚</div>
              <h3>Learn</h3>
              <p>Education &amp; Experiential Learning Tourism</p>
              <span className="pillar-link">Explore Education</span>
            </Link>
            <Link href="/experiences?pillar=property" className="pillar-card">
              <div className="pillar-icon">🏡</div>
              <h3>Live</h3>
              <p>Property &amp; Lifestyle Tourism</p>
              <span className="pillar-link">Explore Property</span>
            </Link>
            <Link href="/experiences?pillar=nature" className="pillar-card">
              <div className="pillar-icon">🌴</div>
              <h3>Explore</h3>
              <p>Nature &amp; Adventure Tourism</p>
              <span className="pillar-link">Explore Nature</span>
            </Link>
            <Link href="/experiences?pillar=culture" className="pillar-card">
              <div className="pillar-icon">🏛️</div>
              <h3>Connect</h3>
              <p>Culture &amp; Heritage Tourism</p>
              <span className="pillar-link">Explore Culture</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Experiences</h2>
            <p>Hand-curated journeys for discerning international travellers.</p>
          </div>
          <div className="experiences-grid">
            <div className="experience-card">
              <div className="experience-badge badge-wellness">Wellness</div>
              <div className="experience-body">
                <h3>Langkawi Wellness Retreat</h3>
                <p className="experience-location">Langkawi, Kedah</p>
                <p className="experience-desc">A transformational 7-day wellness journey combining traditional healing, spa therapies, and mindful island living.</p>
                <div className="experience-footer">
                  <span className="experience-duration">7 Days / 6 Nights</span>
                  <Link href="/experiences/W001-langkawi-wellness-retreat" className="experience-cta">Learn More</Link>
                </div>
              </div>
            </div>
            <div className="experience-card">
              <div className="experience-badge badge-wellness">Health</div>
              <div className="experience-body">
                <h3>Penang Health Screening Journey</h3>
                <p className="experience-location">Penang</p>
                <p className="experience-desc">Executive health screening arranged with a licensed partner hospital, combined with Georgetown heritage and culinary discovery.</p>
                <div className="experience-footer">
                  <span className="experience-duration">4 Days / 3 Nights</span>
                  <Link href="/experiences/W002-penang-health-screening" className="experience-cta">Learn More</Link>
                </div>
              </div>
            </div>
            <div className="experience-card">
              <div className="experience-badge badge-education">Education</div>
              <div className="experience-body">
                <h3>KL University Discovery Tour</h3>
                <p className="experience-location">Kuala Lumpur</p>
                <p className="experience-desc">Guided campus visits, academic consultations, and student life immersion across top universities.</p>
                <div className="experience-footer">
                  <span className="experience-duration">5 Days / 4 Nights</span>
                  <Link href="/experiences/E001-kl-university-discovery" className="experience-cta">Learn More</Link>
                </div>
              </div>
            </div>
            <div className="experience-card">
              <div className="experience-badge badge-property">Property</div>
              <div className="experience-body">
                <h3>KL Property Discovery Tour</h3>
                <p className="experience-location">Kuala Lumpur</p>
                <p className="experience-desc">A curated property investment tour with developer briefings, site visits, and lifestyle integration consultations.</p>
                <div className="experience-footer">
                  <span className="experience-duration">4 Days / 3 Nights</span>
                  <Link href="/experiences/P001-kl-property-discovery" className="experience-cta">Learn More</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="section-cta">
            <Link href="/experiences" className="btn-primary">View All Experiences</Link>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Malaysia</h2>
            <p>From island retreats to highland escapes, Malaysia awaits.</p>
          </div>
          <div className="destinations-grid">
            <Link href="/destinations/kuala-lumpur" className="destination-card">
              <h3>Kuala Lumpur</h3>
              <p>Urban culture, education and property</p>
              <span>Explore</span>
            </Link>
            <Link href="/destinations/penang" className="destination-card">
              <h3>Penang</h3>
              <p>Heritage, wellness and world-class healthcare</p>
              <span>Explore</span>
            </Link>
            <Link href="/destinations/langkawi" className="destination-card">
              <h3>Langkawi</h3>
              <p>Island retreats and nature immersion</p>
              <span>Explore</span>
            </Link>
            <Link href="/destinations/sabah" className="destination-card">
              <h3>Sabah</h3>
              <p>Adventure, biodiversity and eco-tourism</p>
              <span>Explore</span>
            </Link>
            <Link href="/destinations/sarawak" className="destination-card">
              <h3>Sarawak</h3>
              <p>Indigenous culture and rainforest exploration</p>
              <span>Explore</span>
            </Link>
            <Link href="/destinations/cameron-highlands" className="destination-card">
              <h3>Cameron Highlands</h3>
              <p>Cool highlands, tea estates and nature</p>
              <span>Explore</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>How J. Inspired Works</h2>
            <p>Your transformational journey begins with a conversation.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Tell Us Your Goals</h3>
              <p>Share what kind of experience you are looking for. We listen first.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>We Curate Your Journey</h3>
              <p>Our team handpicks the right partners, experiences, and itinerary to match your goals, budget, and timeline.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Travel with Confidence</h3>
              <p>Arrive knowing every detail is arranged. We support you before, during, and after your Malaysia experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Ready to Begin Your Journey?</h2>
            <p>Speak with our team today. No obligation. Just a conversation about what Malaysia can offer you.</p>
            <a href="https://wa.me/60123700348" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="partner-strip">
        <div className="container">
          <div className="section-header">
            <h2>Are You a Malaysian Tourism Partner?</h2>
            <p>Join the J. Inspired partner network and reach international travellers seeking Malaysian experiences.</p>
          </div>
          <div className="partner-strip-ctas">
            <Link href="/partners/join" className="btn-primary">Apply to Partner With Us</Link>
            <Link href="/partners" className="btn-outline">Learn About the Programme</Link>
          </div>
        </div>
      </section>

    </main>
  );
}

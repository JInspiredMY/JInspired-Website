import Link from "next/link";

export default function PartnerJoin() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Partner Application</p>
          <h1 className="page-hero-headline">Apply to Join the J. Inspired Partner Network</h1>
          <p className="page-hero-sub">Complete this form and our team will review your application within 2 business days. Partnership is free to join during Phase 1.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">

            <div className="contact-form-col">
              <h2>Partner Application Form</h2>
              <p className="contact-intro">Tell us about your business and the services you offer to international travellers. The more detail you provide, the faster we can assess your application.</p>

              <form
                action="https://formspree.io/f/mqevykjn"
                method="POST"
                className="contact-form"
              >
                <div className="form-group">
                  <label htmlFor="business_name">Business Name</label>
                  <input type="text" id="business_name" name="business_name" placeholder="Your registered business name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="contact_name">Your Full Name</label>
                  <input type="text" id="contact_name" name="contact_name" placeholder="Your name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">WhatsApp Number</label>
                  <input type="text" id="phone" name="phone" placeholder="e.g. +60 12 345 6789" required />
                </div>

                <div className="form-group">
                  <label htmlFor="website">Business Website</label>
                  <input type="text" id="website" name="website" placeholder="https://yourwebsite.com (if available)" />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Partner Category</label>
                  <select id="category" name="category" required>
                    <option value="">Select your category</option>
                    <option value="healthcare">Healthcare and Wellness</option>
                    <option value="education">Education Institution</option>
                    <option value="property">Property and Lifestyle</option>
                    <option value="nature">Nature and Adventure Tourism</option>
                    <option value="culture">Culture and Heritage Tourism</option>
                    <option value="accommodation">Accommodation</option>
                    <option value="transport">Transport and Logistics</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="location">Primary Location</label>
                  <input type="text" id="location" name="location" placeholder="e.g. Kuala Lumpur, Penang, Langkawi" required />
                </div>

                <div className="form-group">
                  <label htmlFor="years">Years in Operation</label>
                  <select id="years" name="years">
                    <option value="">Select</option>
                    <option value="less1">Less than 1 year</option>
                    <option value="1to3">1 to 3 years</option>
                    <option value="3to5">3 to 5 years</option>
                    <option value="5to10">5 to 10 years</option>
                    <option value="10plus">More than 10 years</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="international">Do you currently serve international clients?</label>
                  <select id="international" name="international">
                    <option value="">Select</option>
                    <option value="yes_regularly">Yes, regularly</option>
                    <option value="yes_occasionally">Yes, occasionally</option>
                    <option value="no_looking">Not yet, but looking to</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="services">Describe Your Services</label>
                  <textarea id="services" name="services" rows={4} placeholder="What services do you offer? Who are your typical customers? What makes your business unique?" required></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="why">Why Do You Want to Partner With J. Inspired?</label>
                  <textarea id="why" name="why" rows={3} placeholder="Tell us what you hope to achieve through this partnership." required></textarea>
                </div>

                <div className="form-group form-consent">
                  <input type="checkbox" id="consent" name="consent" required />
                  <label htmlFor="consent">I confirm that the information provided is accurate and I agree to J. Inspired contacting me to discuss this partnership application.</label>
                </div>

                <input type="hidden" name="_subject" value="New Partner Application - J. Inspired" />

                <button type="submit" className="btn-primary form-submit">Submit Partner Application</button>
              </form>
            </div>

            <div className="contact-info-col">
              <div className="contact-info-box">
                <h3>What Happens Next</h3>
                <ol className="contact-steps">
                  <li>We review your application within 2 business days.</li>
                  <li>Our team contacts you on WhatsApp to schedule a brief verification call.</li>
                  <li>We complete your partner profile and onboard you to the directory.</li>
                  <li>You start receiving curated referrals from international travellers.</li>
                </ol>
              </div>

              <div className="contact-info-box">
                <h3>Partnership is Free in Phase 1</h3>
                <p>There are no upfront fees, monthly charges, or lock-in contracts. J. Inspired earns a referral commission only when we successfully refer confirmed business to you.</p>
                <p>Commission rates are agreed transparently during onboarding and vary by service category.</p>
              </div>

              <div className="contact-info-box">
                <h3>Have Questions First?</h3>
                <p>Prefer to speak with us before applying? Reach us directly on WhatsApp and we will answer any questions about the partner programme.</p>
                <a href="https://wa.me/60123700348" className="btn-whatsapp contact-wa-btn" target="_blank" rel="noopener noreferrer">💬 Chat on WhatsApp</a>
              </div>

              <div className="contact-info-box">
                <h3>Partner Categories</h3>
                <div className="contact-pillars">
                  <span className="contact-pillar-link">🏥 Healthcare and Wellness</span>
                  <span className="contact-pillar-link">🎓 Education Institutions</span>
                  <span className="contact-pillar-link">🏠 Property and Lifestyle</span>
                  <span className="contact-pillar-link">🌿 Nature and Adventure Tourism</span>
                  <span className="contact-pillar-link">🏛️ Culture and Heritage Tourism</span>
                  <span className="contact-pillar-link">🏨 Accommodation</span>
                  <span className="contact-pillar-link">🚗 Transport and Logistics</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

import Link from "next/link";

export default function Contact() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Get In Touch</p>
          <h1 className="page-hero-headline">Start Your Malaysia Journey Today</h1>
          <p className="page-hero-sub">Tell us what you are looking for and our team will get back to you within one business day.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">

            <div className="contact-form-col">
              <h2>Send Us an Enquiry</h2>
              <p className="contact-intro">Fill in the form below and we will respond within one business day. For faster responses, reach us directly on WhatsApp.</p>

              <form
                action="https://formspree.io/f/mqevykjn"
                method="POST"
                className="contact-form"
              >
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your full name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required />
                </div>

                <div className="form-group">
                  <label htmlFor="country">Country of Residence</label>
                  <input type="text" id="country" name="country" placeholder="e.g. Singapore, China, United Kingdom" />
                </div>

                <div className="form-group">
                  <label htmlFor="interest">I Am Interested In</label>
                  <select id="interest" name="interest" required>
                    <option value="">Select a journey type</option>
                    <option value="wellness">Health and Wellness Travel</option>
                    <option value="education">Education and University Discovery</option>
                    <option value="property">Property and Lifestyle</option>
                    <option value="nature">Nature and Adventure</option>
                    <option value="culture">Culture and Heritage</option>
                    <option value="group">Group or Corporate Travel</option>
                    <option value="custom">Custom Experience</option>
                    <option value="partner">Partner With J. Inspired</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="travel_date">Preferred Travel Period</label>
                  <input type="text" id="travel_date" name="travel_date" placeholder="e.g. March 2026, Q2 2026, Flexible" />
                </div>

                <div className="form-group">
                  <label htmlFor="group_size">Group Size</label>
                  <select id="group_size" name="group_size">
                    <option value="">Select group size</option>
                    <option value="solo">Solo Traveller</option>
                    <option value="couple">Couple (2 persons)</option>
                    <option value="small">Small Group (3 to 6 persons)</option>
                    <option value="medium">Medium Group (7 to 15 persons)</option>
                    <option value="large">Large Group (16 or more persons)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Tell Us About Your Journey Goals</label>
                  <textarea id="message" name="message" rows={5} placeholder="What are you hoping to achieve or experience during your Malaysia visit? The more you share, the better we can curate for you." required></textarea>
                </div>

                <div className="form-group form-consent">
                  <input type="checkbox" id="consent" name="consent" required />
                  <label htmlFor="consent">I agree to J. Inspired contacting me regarding my enquiry. My information will not be shared with third parties without consent.</label>
                </div>

                <button type="submit" className="btn-primary form-submit">Send My Enquiry</button>
              </form>
            </div>

            <div className="contact-info-col">
              <div className="contact-info-box">
                <h3>Prefer to Talk Directly?</h3>
                <p>Our team is available on WhatsApp for faster responses. Most enquiries are answered within a few hours during business hours.</p>
                <a href="https://wa.me/60123700348" className="btn-whatsapp contact-wa-btn" target="_blank" rel="noopener noreferrer">💬 Chat on WhatsApp</a>
              </div>

              <div className="contact-info-box">
                <h3>What Happens After You Enquire</h3>
                <ol className="contact-steps">
                  <li>We review your enquiry and match it to the right experience or curate a custom option.</li>
                  <li>Our team contacts you within one business day to discuss your goals in detail.</li>
                  <li>We share a tailored proposal with options, pricing, and itinerary outline.</li>
                  <li>Once confirmed, we handle all the arrangements with our verified partners.</li>
                </ol>
              </div>

              <div className="contact-info-box">
                <h3>Our Journey Pillars</h3>
                <div className="contact-pillars">
                  <Link href="/experiences?pillar=wellness" className="contact-pillar-link">🌿 Health and Wellness</Link>
                  <Link href="/experiences?pillar=education" className="contact-pillar-link">📚 Education Discovery</Link>
                  <Link href="/experiences?pillar=property" className="contact-pillar-link">🏡 Property and Lifestyle</Link>
                  <Link href="/experiences?pillar=nature" className="contact-pillar-link">🌴 Nature and Adventure</Link>
                  <Link href="/experiences?pillar=culture" className="contact-pillar-link">🏛️ Culture and Heritage</Link>
                </div>
              </div>

              <div className="contact-info-box contact-location-box">
                <h3>Based in Malaysia</h3>
                <p>J. Inspired operates across Malaysia with curated experiences in Kuala Lumpur, Penang, Langkawi, Sabah, Sarawak, Cameron Highlands, and Selangor.</p>
                <p className="contact-response-note">Response time: Within 1 business day</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

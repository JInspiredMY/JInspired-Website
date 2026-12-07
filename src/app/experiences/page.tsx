import Link from "next/link";

const experiences = [
  {
    id: "W001",
    slug: "W001-langkawi-wellness-retreat",
    title: "Langkawi Wellness Retreat",
    location: "Langkawi, Kedah",
    pillar: "Wellness",
    badge: "badge-wellness",
    duration: "7 Days / 6 Nights",
    groupSize: "1 to 8 Persons",
    desc: "A transformational 7-day wellness journey combining traditional healing, spa therapies, yoga, and mindful island living in the jewel of Kedah.",
    highlights: ["Traditional Malay healing therapies", "Daily yoga and meditation", "Luxury spa treatments", "Island nature immersion"],
  },
  {
    id: "W002",
    slug: "W002-penang-health-screening",
    title: "Penang Health Screening Journey",
    location: "Penang",
    pillar: "Health",
    badge: "badge-wellness",
    duration: "4 Days / 3 Nights",
    groupSize: "1 to 4 Persons",
    desc: "Executive health screening arranged with a licensed partner hospital in Penang, combined with heritage exploration and culinary discovery.",
    highlights: ["Executive health screening with a licensed partner hospital", "Screening day transfers and coordination", "Georgetown heritage tour", "Penang culinary experiences"],
  },
  {
    id: "E001",
    slug: "E001-kl-university-discovery",
    title: "KL University Discovery Tour",
    location: "Kuala Lumpur",
    pillar: "Education",
    badge: "badge-education",
    duration: "5 Days / 4 Nights",
    groupSize: "1 to 6 Persons",
    desc: "Guided campus visits, academic consultations, and student life immersion across Kuala Lumpur top universities for prospective international students.",
    highlights: ["Campus tours at top universities", "Academic advisor consultations", "Student life immersion", "Scholarship and intake briefings"],
  },
  {
    id: "P001",
    slug: "P001-kl-property-discovery",
    title: "KL Property Discovery Tour",
    location: "Kuala Lumpur",
    pillar: "Property",
    badge: "badge-property",
    duration: "4 Days / 3 Nights",
    groupSize: "1 to 4 Persons",
    desc: "A curated property investment tour featuring developer briefings, site visits, legal consultations, and MM2H programme guidance for international investors.",
    highlights: ["Developer site visits", "Legal and financial briefings", "MM2H programme consultation", "Lifestyle area tours"],
  },
];

const pillars = [
  { label: "All Experiences", value: "all" },
  { label: "Health and Wellness", value: "wellness" },
  { label: "Education", value: "education" },
  { label: "Property", value: "property" },
  { label: "Nature and Adventure", value: "nature" },
  { label: "Culture and Heritage", value: "culture" },
];

export default function Experiences() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Curated Journeys</p>
          <h1 className="page-hero-headline">Transformational Experiences in Malaysia</h1>
          <p className="page-hero-sub">Every J. Inspired experience is personally curated across five pillars — health and wellness, education, property and lifestyle, nature and adventure, and culture and heritage.</p>
        </div>
      </section>

      <section className="experiences-page-section">
        <div className="container">

          <div className="pillar-filter-bar">
            {pillars.map((p) => (
              <span key={p.value} className="pillar-filter-item">{p.label}</span>
            ))}
          </div>

          <div className="experiences-page-grid">
            {experiences.map((exp) => (
              <div key={exp.id} className="exp-page-card">
                <div className="exp-page-header">
                  <div className={`experience-badge ${exp.badge}`}>{exp.pillar}</div>
                  <span className="exp-id">{exp.id}</span>
                </div>
                <div className="exp-page-body">
                  <h2>{exp.title}</h2>
                  <p className="exp-page-location">📍 {exp.location}</p>
                  <p className="exp-page-desc">{exp.desc}</p>
                  <ul className="exp-highlights">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="exp-page-meta">
                    <div className="exp-meta-item">
                      <span className="exp-meta-label">Duration</span>
                      <span className="exp-meta-value">{exp.duration}</span>
                    </div>
                    <div className="exp-meta-item">
                      <span className="exp-meta-label">Group Size</span>
                      <span className="exp-meta-value">{exp.groupSize}</span>
                    </div>
                  </div>
                  <div className="exp-page-actions">
                    <Link href={"/experiences/" + exp.slug} className="btn-primary">View Full Details</Link>
                    <a href="https://wa.me/60123700348" className="exp-whatsapp-link" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="experiences-custom-cta">
            <div className="custom-cta-box">
              <h2>Looking for Something Specific?</h2>
              <p>We curate custom journeys beyond our standard catalogue. Tell us your goals and we will design an experience built around you.</p>
              <div className="custom-cta-actions">
                <a href="https://wa.me/60123700348" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
                <Link href="/contact" className="btn-outline">Send an Enquiry</Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

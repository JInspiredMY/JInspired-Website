import Link from "next/link";

const destinations = [
  {
    slug: "kuala-lumpur",
    name: "Kuala Lumpur",
    tagline: "Malaysia Capital of Culture, Education and Opportunity",
    desc: "A dynamic metropolis that seamlessly blends modern ambition with rich cultural heritage. Kuala Lumpur is Malaysia premier destination for education discovery, property investment, and urban lifestyle exploration.",
    pillars: ["Education", "Property", "Wellness", "Culture"],
    highlights: ["Top-ranked universities and colleges", "International property investment hub", "World-class healthcare facilities", "Vibrant food and cultural scene"],
    icon: "🏙️",
  },
  {
    slug: "penang",
    name: "Penang",
    tagline: "Heritage, Wellness and World-Class Healthcare",
    desc: "A UNESCO World Heritage city renowned for its internationally accredited hospitals, thriving wellness scene, and extraordinary culinary culture. Penang is Malaysia leading medical tourism destination.",
    pillars: ["Health", "Wellness", "Culture", "Food"],
    highlights: ["Internationally accredited private hospitals", "Executive health screening programmes", "UNESCO Georgetown heritage", "Asia best street food destination"],
    icon: "🏛️",
  },
  {
    slug: "langkawi",
    name: "Langkawi",
    tagline: "Island Retreats, Nature Immersion and Wellness Escapes",
    desc: "A UNESCO Global Geopark and duty-free island offering some of Malaysia most transformational wellness retreats. Langkawi combines pristine nature, healing traditions, and island serenity.",
    pillars: ["Wellness", "Nature", "Retreat", "Eco"],
    highlights: ["Luxury wellness and spa retreats", "Traditional Malay healing experiences", "UNESCO Geopark nature tours", "Duty-free island lifestyle"],
    icon: "🌴",
  },
  {
    slug: "sabah",
    name: "Sabah",
    tagline: "Adventure, Biodiversity and Eco-Tourism",
    desc: "Malaysian Borneo richest eco-tourism destination. Sabah offers unparalleled wildlife encounters, rainforest expeditions, coral reef diving, and one of the world most biodiverse natural environments.",
    pillars: ["Eco", "Adventure", "Wildlife", "Nature"],
    highlights: ["Kinabalu Park and Mount Kinabalu", "Orang-utan sanctuaries", "World-class diving at Sipadan", "Rainforest and river expeditions"],
    icon: "🦧",
  },
  {
    slug: "sarawak",
    name: "Sarawak",
    tagline: "Indigenous Culture and Rainforest Exploration",
    desc: "The land of the hornbill offers a profound immersion into indigenous Dayak culture, ancient rainforests, and unique community-based tourism experiences found nowhere else on earth.",
    pillars: ["Culture", "Eco", "Indigenous", "Nature"],
    highlights: ["Iban and Bidayuh longhouse stays", "Bako and Mulu national parks", "Sarawak Cultural Village", "Community-based tourism programmes"],
    icon: "🌿",
  },
  {
    slug: "cameron-highlands",
    name: "Cameron Highlands",
    tagline: "Cool Highlands, Tea Estates and Nature Escapes",
    desc: "Malaysia most beloved highland retreat offers cool temperatures, rolling tea plantations, strawberry farms, and a peaceful escape from the tropical heat. Ideal for wellness and nature seekers.",
    pillars: ["Wellness", "Nature", "Retreat", "Agriculture"],
    highlights: ["BOH and Cameron Valley tea estates", "Strawberry and vegetable farms", "Mossy forest nature walks", "Cool climate wellness retreats"],
    icon: "🍵",
  },
];

export default function Destinations() {
  return (
    <main>

      <section className="page-hero">
        <div className="container">
          <p className="hero-eyebrow">Explore Malaysia</p>
          <h1 className="page-hero-headline">Discover Malaysia Most Transformational Destinations</h1>
          <p className="page-hero-sub">From world-class medical facilities in Penang to pristine rainforests in Sabah — every Malaysian destination offers something truly extraordinary for the purposeful traveller.</p>
        </div>
      </section>

      <section className="destinations-index-section">
        <div className="container">
          <div className="destinations-index-grid">
            {destinations.map((dest) => (
              <Link key={dest.slug} href={"/destinations/" + dest.slug} className="dest-index-card">
                <div className="dest-index-icon">{dest.icon}</div>
                <div className="dest-index-body">
                  <h2>{dest.name}</h2>
                  <p className="dest-index-tagline">{dest.tagline}</p>
                  <p className="dest-index-desc">{dest.desc}</p>
                  <div className="dest-index-pillars">
                    {dest.pillars.map((p) => (
                      <span key={p} className="dest-pillar-tag">{p}</span>
                    ))}
                  </div>
                  <ul className="dest-index-highlights">
                    {dest.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <span className="dest-index-cta">Explore {dest.name} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-content">
            <h2>Not Sure Where to Start?</h2>
            <p>Tell us your interests and our team will recommend the right Malaysian destination for your journey.</p>
            <div className="cta-strip-buttons">
              <a href="https://wa.me/60XXXXXXXXX" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat with Us on WhatsApp</a>
              <Link href="/contact" className="btn-outline-white">Send an Enquiry</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

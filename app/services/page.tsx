import type { Metadata } from "next";
import {
  educationMarketFocus,
  engagementFormats,
  engagementSteps,
  partnerTypes,
  services,
  targetMarkets
} from "@/lib/site-data";
import "../ecosystem-collaboration/ecosystem-collaboration.css";

export const metadata: Metadata = {
  title: "AI, AML/KYC, Banking Risk & ESG Advisory Services in Singapore",
  description: "Explore OMNeXa advisory services in responsible AI, AML/KYC and sanctions, banking onboarding and payments, career guidance, sustainability and wellbeing. Singapore-based consultancy.",
  alternates: { canonical: "/services" },
  openGraph: { title: "OMNeXa Services & Consultancy", description: "Practical AI, AML/KYC training, human capability and sustainability consultancy with Dhiraj Kumar.", url: "https://www.omnexagoc.com/services", type: "website" }
};

const serviceLenses = [
  {
    title: "People & institutions",
    description: "Education, employability, leadership and capability-building designed for a workforce being reshaped by AI."
  },
  {
    title: "Banks & regulated enterprises",
    description: "Technology and functional banking transformation across payments, onboarding, financial crime, risk, controls and reporting."
  },
  {
    title: "AI & transformation leaders",
    description: "Responsible AI, governance, cybersecurity, human-defined automation and operating-model design for practical adoption."
  }
];

const serviceAnchors = [
  "career-education-purpose-led-growth",
  "banking-transformation-risk-control",
  "sustainability-esg-corporate-alignment",
  "ai-technology-responsible-innovation",
  "well-being-conscious-leadership"
];

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero section-shell aligned-section">
        <p className="eyebrow">Services</p>
        <h1>Transformation services built around practical outcomes.</h1>
        <p>
          OMNeXa combines advisory, leadership facilitation and implementation support across technology,
          functional banking, risk and controls, AI readiness, education, sustainability and human capability.
        </p>
        <div className="work-hero-actions">
          <a className="button primary" href="/consultancy">Explore consultancy &amp; free discovery calls →</a>
          <a className="button secondary" href="/work">See products aligned to these services →</a>
        </div>
      </section>

      <section className="section-shell aligned-section preview-section" aria-labelledby="consultancy-title"><p className="eyebrow">Focused advisory</p><h2 id="consultancy-title">Consultancy: a clear starting point.</h2><p>Bring a specific challenge in responsible AI, banking and risk, education and careers, sustainability or human capability. Explore the available consultancy sessions and discovery-call options before choosing your next step.</p><a className="button primary" href="/consultancy">View consultancy options →</a></section>

      <section className="section-shell service-lead-grid" aria-label="OMNeXa service lenses">
        {serviceLenses.map((lens) => (
          <article key={lens.title}>
            <h3>{lens.title}</h3>
            <p>{lens.description}</p>
          </article>
        ))}
      </section>

      <section id="young-minds" className="section-shell aligned-section preview-section" aria-labelledby="young-minds-title">
        <p className="eyebrow">Education · OMNeXa Young Minds</p>
        <h2 id="young-minds-title">Don't just learn AI. Learn to lead AI.</h2>
        <p>School-age learners develop independent thinking, coding skills and responsible innovation through two complementary programmes for Classes 4–8.</p>
        <div className="service-preview-grid">
          <article className="service-card"><h3>Human-Centered AI &amp; app development</h3><p>24 one-hour sessions across six modules: AI literacy, generative AI, fairness and privacy, human oversight, design thinking, visual coding and a final app project.</p></article>
          <article className="service-card"><h3>Physical AI &amp; Robotics</h3><p>Planned 24-session Arduino Innovation Lab with FTS Robotics, covering electronics, sensors, automation, coding and safe practical model projects.</p></article>
        </div>
        <p>Think with purpose. Create with intelligence. Act with responsibility. No prior coding experience is required for the AI foundation. Fees, dates and partner delivery are subject to confirmation.</p>
        <div className="work-hero-actions"><a className="button primary" href={process.env.VERCEL_ENV === "production" ? "https://omnexa-career.omnexagoc.com/education/young-minds" : "https://omnexa-career.preview.omnexagoc.com/education/young-minds"}>Explore curriculum &amp; learning pathways →</a><a className="button secondary" href="mailto:support@omnexagoc.com?subject=OMNeXa%20Young%20Minds%20school%20enquiry">School or parent enquiry →</a></div>
      </section>

      <section className="section-shell service-stack-page aligned-section">
        {services.map((service, index) => (
          <article className="service-row tilt-card" id={serviceAnchors[index]} key={service.title}>
            <div className="service-number">{index + 1}</div>
            <div>
              <p className="eyebrow">{service.eyebrow}</p>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <a href={`/services/${serviceAnchors[index]}`}>Explore this service →</a>
            </div>
            <ul>
              {service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section className="section-shell preview-section aligned-section">
        <div className="section-heading">
          <p className="eyebrow">Partner types</p>
          <h2>Collaboration shaped around the problem, not a fixed package.</h2>
        </div>
        <div className="service-preview-grid">
          {partnerTypes.map((partner) => (
            <article className="service-card" key={partner.title}>
              <h3>{partner.title}</h3>
              <p>{partner.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band ecosystem-promo-band">
        <div className="section-shell aligned-section ecosystem-promo">
          <div>
            <p className="eyebrow">Build with an ecosystem</p>
            <h2>Bring complementary partners around a shared outcome.</h2>
            <p>Explore how OMNeXa approaches future-of-work collaboration across education, skills, opportunity, well-being and responsible technology—and how organisations can start a partnership conversation.</p>
          </div>
          <div className="hero-actions">
            <a className="button primary" href="/ecosystem-collaboration">Explore ecosystem collaboration →</a>
            <a className="button secondary" href="https://omnexa-career.omnexagoc.com/partners" target="_blank" rel="noopener noreferrer">Open the partner portal ↗</a>
          </div>
        </div>
      </section>

      <section className="band market-band">
        <div className="section-shell aligned-section">
          <div className="section-heading">
            <p className="eyebrow">Global education pathways</p>
            <h2>Market-aware guidance with a global perspective.</h2>
            <p>
              OMNeXa supports education and career-readiness conversations across multiple markets,
              helping students, parents and institutions compare pathways with local context and future-skills awareness.
            </p>
          </div>
          <div className="market-list">
            {targetMarkets.map((market) => (
              <span className="tilt-card" key={market}>{market}</span>
            ))}
          </div>
          <div className="education-focus-grid">
            {educationMarketFocus.map((item) => (
              <article className="tilt-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section-shell aligned-section">
          <div className="section-heading">
            <p className="eyebrow">Engagement model</p>
            <h2>Choose how much support your team needs.</h2>
            <p><a href="/advisory#fractional">Compare fractional BFSI advisory options</a> for operational improvement, AML/KYC and responsible AI. Combine senior oversight with targeted training from skills partners.</p>
          </div>
          <div className="format-grid">
            {engagementFormats.map((format, index) => (
              <article key={format.title}>
                <span>{index + 1}</span>
                <h3>{format.title}</h3>
                <p>{format.description}</p>
              </article>
            ))}
          </div>

          <div className="section-heading compact-heading">
            <p className="eyebrow">Roadmap</p>
            <h2>Discovery to scale.</h2>
          </div>
          <div className="timeline">
            {engagementSteps.map((step, index) => (
              <div key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

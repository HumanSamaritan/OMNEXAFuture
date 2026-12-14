import { ConsultancyCurrency, ConsultancyPrice } from "@/components/ConsultancyCurrency";
import type { Metadata } from "next";
import { companyLinkedIn, consultancyContact, consultancyFaqs, consultancySessions, discoveryBookingUrl } from "@/lib/consultancy";
import "./consultancy.css";

const siteUrl = "https://www.omnexagoc.com";
const pageUrl = `${siteUrl}/consultancy`;
const description = "Explore OMNeXa consultancy with Dhiraj Kumar: practical AI, prototype roadmaps, responsible AI, NeXaAML demos, AML/KYC and Tranche 2 training, HMS wellbeing and sustainability action. Start with a free 15-minute discovery call.";

export const metadata: Metadata = {
  title: "Consultancy & 1:1 Sessions with Dhiraj Kumar",
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "OMNeXa Consultancy | Practical AI, AML/KYC, HMS & Sustainability",
    description,
    url: pageUrl,
    type: "website",
    images: [{ url: "/dhiraj-founder.png", width: 1254, height: 1254, alt: "Dhiraj Kumar, Founder & CEO of OMNeXa" }]
  },
  twitter: { card: "summary_large_image", title: "OMNeXa Consultancy with Dhiraj Kumar", description, images: ["/dhiraj-founder.png"] }
};

const services = consultancySessions.map((session) => ({
  "@type": "Service",
  "@id": `${pageUrl}#${session.id}`,
  name: session.title,
  serviceType: session.title,
  description: `${session.summary} Session outputs: ${session.outcomes.join("; ")}. ${session.scope}`,
  url: `${pageUrl}#${session.id}`,
  provider: { "@id": `${siteUrl}/#organization` },
  availableChannel: { "@type": "ServiceChannel", serviceUrl: `${pageUrl}/book?service=${session.id}` },
  audience: { "@type": "Audience", audienceType: session.audience },
  areaServed: "Global"
}));

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage", "@id": `${pageUrl}#webpage`, url: pageUrl,
      name: "OMNeXa Consultancy & 1:1 Sessions with Dhiraj Kumar", description,
      dateModified: "2026-10-31", isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      mainEntity: { "@id": `${pageUrl}#catalog` }
    },
    {
      "@type": "OfferCatalog", "@id": `${pageUrl}#catalog`, name: "OMNeXa consultancy sessions",
      itemListElement: services.map((service) => ({ "@type": "Offer", itemOffered: { "@id": service["@id"] }, url: service.availableChannel.serviceUrl }))
    },
    ...services,
    {
      "@type": "FAQPage", "@id": `${pageUrl}#faq`,
      mainEntity: consultancyFaqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
    },
    {
      "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: "Consultancy", item: pageUrl }
      ]
    }
  ]
};

const outcomes: Record<string, [string, string]> = {
  "aml-kyc-training": ["Review an AML/KYC case", "Walk through a fictional NeXaAML case and take away an evidence and escalation checklist."],
  "responsible-ai-oversight": ["Check an AI use case for risk", "Map the main risks and identify where a person needs to review or approve a decision."],
  "practical-ai-workflow": ["Build an AI workflow", "Turn one recurring task into a workflow with a tested prompt and verification checklist."],
  "ai-prototype-roadmap": ["Plan an AI prototype", "Leave with a one-page product brief, build priorities and assumptions to test."],
  "ai-career-readiness": ["Plan your next career move", "Choose a portfolio project and build a 30-day learning plan around your target role."],
  "sustainability-action": ["Start a sustainability project", "Design one experiment and choose measures to review after 30 days."],
  "wellbeing-hms": ["Explore a wellbeing habit", "Identify a trigger, practise a pause and plan a seven-day reflection exercise."]
};
const order = Object.keys(outcomes);
const sessions = [...consultancySessions].sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));

export default function ConsultancyPage() {
  return (
    <main className="consultancy-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="section-shell consult-intro">
        <div>
          <h1>Banking, risk and responsible AI consulting in Singapore</h1>
          <p>Book a 30 or 60-minute online session with Dhiraj Kumar. Unsure which fits? Start with a free call.</p>
        </div>
        <a className="button primary" href={discoveryBookingUrl}>Book a free 15-minute call →</a>
      </section>
      <section className="section-shell consult-options" aria-labelledby="session-heading">
        <h2 id="session-heading">Choose the outcome you need</h2>
        <ConsultancyCurrency><div className="consultancy-grid">
          {sessions.map((session) => (
            <article className="service-card consultancy-card" id={session.id} key={session.id}>
              <h3>{outcomes[session.id]?.[0] ?? session.title}</h3>
              <p className="consultancy-card-preview">{outcomes[session.id]?.[1] ?? session.summary}</p>
              <div className="session-fee">
                <span className="session-time"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>{session.minutes} min</span>
                <ConsultancyPrice cents={session.priceCents} base={session.currency} /></div>
              <details className="consultancy-card-details" {...{name: "service-options"}}>
                <summary><span className="when-closed">View service details</span><span className="when-open">Hide service details</span><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></summary>
                <div className="consultancy-card-detail-body">
                  <h4>Who it’s for</h4><p>{session.audience}</p>
                  <h4>What we’ll cover</h4><p>{session.summary}</p>
                  <h4>What you’ll take away</h4>
                  <ul>{session.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
                  <p className="consultancy-scope">{session.scope}</p>
                </div>
              </details>
              <a className="button secondary" href={discoveryBookingUrl}>Book a free 15-minute call →</a>
            </article>
          ))}
        </div></ConsultancyCurrency>
      </section>

      <section className="section-shell consult-more">
        <h2>Need support for a team?</h2>
        <p>We agree fees and scope separately for workshops, implementation and <a href="/advisory#fractional">fractional leadership</a>. <a href={`mailto:${consultancyContact}`}>Discuss your requirements →</a></p>
        <nav aria-label="Specialist advisory">
          <a href="/advisory/aml-kyc">AML/KYC and sanctions</a>
          <a href="/advisory/ai-governance">AI governance for banks</a>
          <a href="/advisory/risk-controls">Risk and controls</a>
        </nav>
        <details>
          <summary>How the sessions work</summary>
          <p>The free call carries no obligation. We confirm the scope and fixed USD fee before payment. Bring a fictional or anonymised example. You retain responsibility for decisions and approvals.</p>
          <p>For wellbeing and sustainability, we use reflection and small experiments. Products are in development. Clinical, environmental and commercial outcomes are not guaranteed.</p>
          <a href="/work/human-machine-sadhana">Explore HMS</a> · <a href="/humans-defining-the-loop">Human oversight</a>
        </details>
      </section>

      <section className="section-shell aligned-section" aria-labelledby="consultancy-faq">
        <h2 id="consultancy-faq">Before you book</h2>
        <div className="faq-list">{consultancyFaqs.map((faq, index) => <details className="faq-item" key={faq.question}>
          <summary><span className="faq-index">{index + 1}</span><span className="faq-question">{faq.question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
          <div className="faq-answer"><p>{faq.answer}</p></div>
        </details>)}</div>
      </section>

      <section className="section-shell aligned-section consultancy-end">
        <div className="hero-actions"><a className="button primary" href={discoveryBookingUrl}>Book a free 15-minute introduction</a><a className="button secondary" href={companyLinkedIn} target="_blank" rel="noopener noreferrer">Follow OMNeXa on LinkedIn ↗</a></div>
      </section>
    </main>
  );
}

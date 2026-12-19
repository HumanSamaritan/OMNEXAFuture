import { specialist } from "@/lib/specialist";
import type { Metadata } from "next";
const url = "https://www.omnexagoc.com/advisory";
export const metadata: Metadata = {
 title: "Fractional BFSI Consulting Singapore | AML/KYC & AI Governance",
 description: "Singapore advisory for banks and fintechs across AML/KYC, operational controls and AI governance, including focused reviews of AI-assisted onboarding workflows.",
 alternates: { canonical: "/advisory" },
 openGraph: { title: "Fractional BFSI Leadership | OMNeXa Singapore", description: "Senior advisory for banking operations, AML/KYC and responsible AI, including reviews of AI-assisted onboarding workflows.", url, type: "website" }
};
const offerings = [
 {id:"aml-kyc",title:"AML/KYC and sanctions advisory",description:"Assess onboarding and financial crime controls, customer due diligence, screening, evidence quality, and remediation. Focus coaching on recurring errors to reduce rework."},
 {id:"ai-governance",title:"Responsible AI and agentic AI governance",description:"Define use-case boundaries, human decision rights, evidence, testing, escalation and accountability. Reuse test cases across releases to contain assurance costs."},
 {id:"risk-controls",title:"Banking risk and regulatory controls",description:"Support first-line control design, risk assessment, control monitoring, and assurance readiness. Train supervisors to run ongoing checks in-house."},
 {id:"transformation",title:"Banking technology and operating-model transformation",description:"Pilot a process change with fractional leadership. Compare cost per case and error rates before funding a wider rollout."}
];
const questions = [
 {q:"When is fractional consulting a cost-effective alternative to a Big Four engagement?",a:"It can suit a firm with an experienced delivery team and a specific leadership gap. Compare proposals for the same scope, including senior adviser time, internal staffing, training, implementation and follow-up. A larger team may be a better fit for simultaneous delivery across several markets."},
 {q:"How do you measure whether the change lasts?",a:"Agree a baseline before work starts. For example, track repeat KYC exceptions, review time and quality checks together. At handover, ask the internal owner to run the next review independently and document any remaining risks."},
 {q:"Does OMNeXa provide AML/KYC advisory in Singapore?",a:"OMNeXa offers advisory support across financial crime risk, onboarding, AML/KYC, sanctions and first-line controls for banks, fintechs and regulated enterprises. Scope is agreed for each engagement."},
 {q:"How does OMNeXa approach AI governance?",a:"OMNeXa's Humans Defining the Loop principle puts human purpose, decision rights, accountability, evidence and escalation at the centre of responsible AI adoption. The OVIA framework supports an evidence-led approach."},
 {q:"Can OMNeXa support fractional or project-based advisory?",a:"OMNeXa can discuss focused advisory, project-based transformation support and capability-building engagements. Availability, deliverables and fees are agreed before work begins."}
];
export default function AdvisoryPage(){
 const schema={"@context":"https://schema.org","@graph":[
   {"@type":"FAQPage",mainEntity:questions.map(({q,a})=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))},
   ...offerings.map(s=>({"@type":"Service","@id":url+"#"+s.id,name:s.title,description:s.description,provider:{"@id":"https://www.omnexagoc.com/#organization"},areaServed:{"@type":"Country",name:"Singapore"},url:url+"/"+s.id}))]};
 return <main className="advisory-overview">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="page-hero section-shell aligned-section"><h1>Banking risk, AML/KYC and responsible AI</h1><p>We help banks and fintechs review controls, improve day-to-day operations and decide where AI needs human oversight.</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss your requirements →</a><a className="button secondary" href="#ai-kyc-workflow-review">Explore the KYC workflow review →</a></div></section>
 <section id="ai-kyc-workflow-review" className="section-shell aligned-section split-section" style={{scrollMarginTop:120}}>
   <div>
     <h2>AI-assisted KYC workflow review</h2>
     <p>For banks and fintechs planning or piloting AI in onboarding. Start with one workflow, such as an assistant that flags missing evidence before a reviewer makes a decision.</p>
   </div>
   <div className="copy-stack">
     <p>We agree the scope with your team. A review can produce:</p>
     <ul>
       <li>Human approval points and named decision owners</li>
       <li>Escalation rules for exceptions and uncertain outputs</li>
       <li>Evidence requirements for reconstructing decisions</li>
       <li>Pre-launch test scenarios for missing evidence and incorrect outputs</li>
     </ul>
     <a className="button primary" href="/contact">Discuss a KYC workflow review →</a>
   </div>
 </section>
 <section id="specialists" className="section-shell aligned-section preview-section" style={{scrollMarginTop:120}}>
   <div className="section-heading"><h2>Specialist advisory</h2></div>
   <div className="service-preview-grid">
    {specialist.map(item=><article className="service-card" key={item.slug}><h3>{item.title}</h3><p>{item.intro}</p><a href={"/advisory/"+item.slug}>Review the scope →</a></article>)}
    <article className="service-card"><h3>Regulatory Knowledge Centre</h3><p>Explore official sources and review questions for Singapore, Australia, India, Hong Kong and the FATF Recommendations.</p><a href="/knowledge/regulatory">Browse the guides →</a></article>
   </div>
 </section>
 <section id="fractional" className="section-shell aligned-section split-section" style={{scrollMarginTop:120}}>
   <div>
     <p className="eyebrow">Fractional leadership for BFSI</p>
     <h2>Considering a Big 4 alternative for your next banking project?</h2>
   </div>
   <div className="copy-stack">
     <p>OMNeXa offers banks, financial services firms and insurers (BFSI) access to a senior adviser for an agreed number of days or a defined project. Your team runs day-to-day delivery and retains decision authority.</p>
     <p><strong>Control the budget.</strong> Agree the work, fees, milestones and exit criteria upfront. Start with one operational problem, such as overdue KYC reviews, or one AI initiative, such as testing an assistant that flags missing evidence.</p>
     <p><strong>Build skills in-house.</strong> A fractional lead can coach process owners, document controls and arrange targeted training with skills partners. Your team takes over with a working procedure, a named owner and a schedule for testing.</p>
     <p><a href="https://omnexa-career.omnexagoc.com">Explore NeXaCareer skills pathways</a></p>
     <a className="button primary" href="/contact">Discuss a fractional role →</a>
   </div>
 </section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Specialist services</p><h2>Practical support for regulated businesses.</h2></div><div className="service-preview-grid">{offerings.map(s=><article className="service-card" id={s.id} key={s.id} style={{scrollMarginTop:"8rem"}}><h3>{s.title}</h3><p>{s.description}</p><a href={`/advisory/${s.id}`}>Explore this service →</a></article>)}</div></section>
 <section className="section-shell aligned-section split-section"><div><p className="eyebrow">Experience and accountability</p><h2>Banking expertise. Human‑led transformation.</h2></div><div className="copy-stack"><p>Founder and CEO Dhiraj Kumar brings more than two decades of experience spanning enterprise transformation, banking technology, risk management, financial crime and regulatory governance, including risk and control leadership at Citi and prior banking experience at Credit Suisse and UBS.</p><a href="/services/banking-transformation-risk-control">Explore banking advisory →</a></div></section>
 <section className="band"><div className="section-shell aligned-section"><div className="section-heading"><p className="eyebrow">Responsible AI in practice</p><h2>Humans define the loop.</h2><p>Our approach connects practical AI assurance, human authority and evidence-led controls.</p></div><div className="service-preview-grid"><article className="service-card"><h3>OVIA framework</h3><p>Explore the OMNeXa approach to evidence and AI assurance.</p><a href="/ovia">Explore OVIA →</a></article><article className="service-card"><h3>The Convergence Brief</h3><p>Insights on human authority, agentic AI and accountable transformation.</p><a href="/convergence-brief">Read our insights →</a></article><article className="service-card"><h3>Human + Agent Collaboration</h3><p>NeXaSetu and NeXaLead are in development to connect governed agent delivery and human capability.</p><a href="/work#human-agent-collaboration">Explore upcoming initiatives →</a></article></div></div></section>
 <section className="section-shell aligned-section"><div className="section-heading"><p className="eyebrow">Questions answered</p><h2>Enterprise advisory FAQ.</h2></div><div className="faq-grid">{questions.map(q=><article className="service-card" key={q.q}><h3>{q.q}</h3><p>{q.a}</p></article>)}</div><div className="hero-actions"><a className="button primary" href="/contact">Start a conversation →</a></div></section>
 </main>;
}

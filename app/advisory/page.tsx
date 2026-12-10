import type { Metadata } from "next";
const url = "https://www.omnexagoc.com/advisory";
export const metadata: Metadata = {
 title: "AML/KYC, Banking Risk & AI Governance Advisory Singapore",
 description: "OMNeXa provides independent advisory for banks, fintechs and regulated enterprises: AML/KYC, sanctions, risk and controls, banking transformation and responsible AI governance in Singapore.",
 alternates: { canonical: "/advisory" },
 openGraph: { title: "Enterprise Advisory | OMNeXa Singapore", description: "Financial crime, risk and controls, banking transformation and responsible AI governance.", url, type: "website" }
};
const offerings = [
 {id:"aml-kyc",title:"AML/KYC and sanctions advisory",description:"Assess onboarding and financial crime controls, customer due diligence, screening, evidence quality, operating procedures and remediation priorities."},
 {id:"ai-governance",title:"Responsible AI and agentic AI governance",description:"Define use-case boundaries, human decision rights, evidence, testing, escalation and accountability before deploying AI agents."},
 {id:"risk-controls",title:"Banking risk and regulatory controls",description:"Support first-line control design, risk assessment, control monitoring, assurance readiness and operating-model improvements."},
 {id:"transformation",title:"Banking technology and operating-model transformation",description:"Connect business requirements, compliance, operations and technology to deliver practical transformation and measurable outcomes."}
];
const questions = [
 {q:"Does OMNeXa provide AML/KYC advisory in Singapore?",a:"OMNeXa offers advisory support across financial crime risk, onboarding, AML/KYC, sanctions and first-line controls for banks, fintechs and regulated enterprises. Scope is agreed for each engagement."},
 {q:"How does OMNeXa approach AI governance?",a:"OMNeXa's Humans Defining the Loop principle puts human purpose, decision rights, accountability, evidence and escalation at the centre of responsible AI adoption. The OVIA framework supports an evidence-led approach."},
 {q:"Can OMNeXa support fractional or project-based advisory?",a:"OMNeXa can discuss focused advisory, project-based transformation support and capability-building engagements. Availability, deliverables and fees are agreed before work begins."}
];
export default function AdvisoryPage(){
 const schema={"@context":"https://schema.org","@graph":offerings.map(s=>({"@type":"Service","@id":url+"#"+s.id,name:s.title,description:s.description,provider:{"@id":"https://www.omnexagoc.com/#organization"},areaServed:{"@type":"Country",name:"Singapore"},url:url+"#"+s.id}))};
 return <main>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="page-hero section-shell aligned-section"><p className="eyebrow">Enterprise Advisory · Singapore</p><h1>AML/KYC, banking risk and responsible AI governance.</h1><p>Independent, human-led advisory for banks, fintechs and regulated enterprises. Connect business, compliance, operations and technology to strengthen controls and deliver transformation responsibly.</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss your requirements →</a><a className="button secondary" href="/consultancy">Explore advisory engagements →</a></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Specialist services</p><h2>Practical support for regulated businesses.</h2></div><div className="service-preview-grid">{offerings.map(s=><article className="service-card" id={s.id} key={s.id} style={{scrollMarginTop:"8rem"}}><h3>{s.title}</h3><p>{s.description}</p><a href="/contact">Discuss this service →</a></article>)}</div></section>
 <section className="section-shell aligned-section split-section"><div><p className="eyebrow">Experience and accountability</p><h2>Banking depth. Technology understanding. Human-led governance.</h2></div><div className="copy-stack"><p>Founder and CEO Dhiraj Kumar brings more than two decades of experience spanning enterprise transformation, banking technology, risk management, financial crime and regulatory governance, including risk and control leadership at Citi and prior banking experience at Credit Suisse and UBS.</p><a href="/dhiraj-kumar">Explore founder credentials →</a><a href="/services/banking-transformation-risk-control">Explore banking advisory →</a></div></section>
 <section className="band"><div className="section-shell aligned-section"><div className="section-heading"><p className="eyebrow">Responsible AI in practice</p><h2>Humans define the loop.</h2><p>Our approach connects practical AI assurance, human authority and evidence-led controls.</p></div><div className="service-preview-grid"><article className="service-card"><h3>OVIA framework</h3><p>Explore the OMNeXa approach to evidence and AI assurance.</p><a href="/ovia">Explore OVIA →</a></article><article className="service-card"><h3>The Convergence Brief</h3><p>Insights on human authority, agentic AI and accountable transformation.</p><a href="/convergence-brief">Read our insights →</a></article><article className="service-card"><h3>Human + Agent Collaboration</h3><p>NeXaSetu and NeXaLead are in development to connect governed agent delivery and human capability.</p><a href="/work#human-agent-collaboration">Explore upcoming initiatives →</a></article></div></div></section>
 <section className="section-shell aligned-section"><div className="section-heading"><p className="eyebrow">Questions answered</p><h2>Enterprise advisory FAQ.</h2></div><div className="service-preview-grid">{questions.map(q=><article className="service-card" key={q.q}><h3>{q.q}</h3><p>{q.a}</p></article>)}</div><div className="hero-actions"><a className="button primary" href="/contact">Start a conversation →</a></div></section>
 </main>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
const site = "https://www.omnexagoc.com";
const entries = [
  {
    "slug": "aml-kyc",
    "title": "AML/KYC and sanctions advisory",
    "meta": "AML KYC & Sanctions Advisory Singapore",
    "intro": "Independent financial crime advisory for banks, fintechs and regulated enterprises, combining business, operations, compliance and technology perspectives.",
    "challenge": "Policies and control requirements must translate into reliable onboarding, screening, review and escalation. Fragmented ownership or evidence can create gaps between the documented framework and day-to-day execution.",
    "scope": [
      "Customer due diligence and onboarding process review",
      "AML/KYC and sanctions control design",
      "Evidence quality, procedure alignment and remediation",
      "First-line ownership, exception escalation and assurance readiness"
    ],
    "outputs": [
      "Prioritised control and process gaps",
      "Practical improvement roadmap",
      "Defined ownership and evidence expectations"
    ],
    "q": "Who can engage OMNeXa for AML/KYC advisory?",
    "answer": "Banks, fintechs and regulated enterprises may discuss a focused assessment, project-based support or fractional advisory. Scope depends on the organisation, jurisdiction and requirements.",
    "related": [
      [
        "Banking risk and controls",
        "/advisory/risk-controls"
      ],
      [
        "NeXaAML — coming soon",
        "/work/nexaaml"
      ]
    ]
  },
  {
    "slug": "ai-governance",
    "title": "AI and agentic AI governance advisory",
    "meta": "AI Governance & Agentic AI Consulting Singapore",
    "intro": "Human-led AI governance and assurance for organisations designing, testing or adopting AI agents, with particular relevance to regulated industries.",
    "challenge": "Technical capability is not the same as authority. Organisations must define what an agent may do, who owns the outcome, what evidence is required and when a human must intervene.",
    "scope": [
      "AI use-case assessment and decision rights",
      "Human authority, operating boundaries and escalation",
      "Requirements-to-test traceability and evidence-led assurance",
      "Agent oversight, challenge and exception management"
    ],
    "outputs": [
      "Defined governance and control requirements",
      "Prioritised assurance and validation scenarios",
      "A practical roadmap for accountable AI adoption"
    ],
    "q": "How does OMNeXa help govern AI agents?",
    "answer": "OMNeXa applies its Humans Defining the Loop principle and OVIA approach to clarify purpose, permitted actions, human accountability and evidence. Engagements are scoped to the organisation's use cases and risk context.",
    "related": [
      [
        "OVIA framework",
        "/ovia"
      ],
      [
        "Humans Defining the Loop",
        "/humans-defining-the-loop"
      ],
      [
        "NeXaSetu and NeXaLead — coming soon",
        "/work#human-agent-collaboration"
      ]
    ]
  },
  {
    "slug": "risk-controls",
    "title": "Banking risk and regulatory controls advisory",
    "meta": "Banking Risk & Regulatory Controls Consulting Singapore",
    "intro": "Practical first-line risk and control advisory for financial institutions seeking stronger accountability, control execution and regulatory readiness.",
    "challenge": "Control frameworks are only effective when people understand their responsibilities, evidence is available and exceptions are addressed. The goal is to connect documented requirements with operating reality.",
    "scope": [
      "First-line risk and control framework review",
      "Control ownership, monitoring and evidence design",
      "Risk assessment and process governance",
      "Assurance readiness and remediation planning"
    ],
    "outputs": [
      "Control-gap register with accountable owners",
      "Prioritised remediation roadmap with proposed actions",
      "Control evidence and monitoring recommendations"
    ],
    "q": "Can OMNeXa support risk and control transformation?",
    "answer": "OMNeXa can support focused assessment and project-based advisory across first-line risk and controls, with deliverables agreed to suit the organisation and relevant regulatory context.",
    "related": [
      [
        "AML/KYC and sanctions advisory",
        "/advisory/aml-kyc"
      ],
      [
        "Banking transformation",
        "/advisory/transformation"
      ]
    ]
  },
  {
    "slug": "transformation",
    "title": "Banking technology and operating-model transformation",
    "meta": "Banking Technology Transformation Consulting Singapore",
    "intro": "Connect business requirements, compliance, operational execution and technology to guide practical transformation in banks and fintechs.",
    "challenge": "Transformation can fail when technology changes are disconnected from business outcomes, operational processes and controls. Alignment across stakeholders is critical before execution and release.",
    "scope": [
      "Business and technology requirement alignment",
      "Operating-model and process design",
      "Change governance and delivery oversight",
      "Testing, evidence and implementation readiness"
    ],
    "outputs": [
      "Defined transformation priorities and scope",
      "Stakeholder and delivery alignment",
      "Control and validation considerations for implementation"
    ],
    "q": "What type of banking transformation support is available?",
    "answer": "OMNeXa can discuss focused advisory, operating-model design and project-based transformation support. Specific delivery responsibilities and outcomes are agreed before engagement.",
    "related": [
      [
        "AI governance",
        "/advisory/ai-governance"
      ],
      [
        "Banking risk and controls",
        "/advisory/risk-controls"
      ]
    ]
  }
];
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams(){ return entries.map(e=>({slug:e.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const e=entries.find(x=>x.slug===slug); if(!e)return {};
 return {title:e.meta,description:e.intro,alternates:{canonical:`/advisory/${e.slug}`},openGraph:{title:e.meta+" | OMNeXa",description:e.intro,url:`${site}/advisory/${e.slug}`,type:"website"}};
}
export default async function AdvisoryDetail({params}:Props){
 const {slug}=await params;const e=entries.find(x=>x.slug===slug);if(!e)notFound();
 const url=`${site}/advisory/${e.slug}`;
 const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","@id":url+"#service",name:e.title,description:e.intro,url,provider:{"@id":site+"/#organization"},areaServed:{"@type":"Country",name:"Singapore"}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"OMNeXa",item:site},{"@type":"ListItem",position:2,name:"Enterprise Advisory",item:site+"/advisory"},{"@type":"ListItem",position:3,name:e.title,item:url}]}]};
 return <main className="advisory-detail"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="page-hero section-shell aligned-section"><p className="eyebrow"><a href="/advisory">Enterprise Advisory</a> / Singapore</p><h1>{e.title}</h1><p>{e.intro}</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss your requirements →</a><a className="button secondary" href="/consultancy">Explore advisory engagements →</a></div></section>
 <section className="section-shell aligned-section split-section"><div><p className="eyebrow">The challenge</p><h2>From intent to effective execution.</h2></div><div className="copy-stack"><p>{e.challenge}</p><a href="/dhiraj-kumar">Explore our founder's experience →</a></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Engagement scope</p><h2>What we do. What you receive.</h2><p>Scope is tailored to your organisation, jurisdiction and risk context.</p></div><div className="advisory-scope"><article className="corporate-card scope-input"><span className="scope-label">01 · ENGAGEMENT ACTIVITIES</span><h3>Areas of support</h3><p className="scope-description">What we may review, assess or design with your team.</p><ol className="scope-list">{e.scope.map((x,i)=><li key={x}><span className="scope-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span>{x}</span></li>)}</ol></article><article className="corporate-card scope-output"><span className="scope-label">02 · ENGAGEMENT OUTPUTS</span><h3>Potential deliverables</h3><p className="scope-description">Practical outputs agreed for your specific engagement.</p><ol className="scope-list">{e.outputs.map((x,i)=><li key={x}><span className="scope-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span>{x}</span></li>)}</ol></article></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Questions answered</p><h2>What to expect.</h2></div><div className="faq-grid"><article><h3>{e.q}</h3><p>{e.answer}</p></article></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Related expertise</p><h2>Explore complementary capabilities.</h2></div><div className="advisory-related">{e.related.map(([label,href])=><a key={href} className="corporate-card" href={href}><span>{label}</span><span aria-hidden="true">→</span></a>)}</div></section></main>;
}

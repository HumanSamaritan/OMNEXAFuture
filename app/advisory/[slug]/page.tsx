import { specialist } from "@/lib/specialist";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
const site = "https://www.omnexagoc.com";
const fractionalExamples: Record<string, [string, string]> = {
  "aml-kyc": ["Can a fractional AML/KYC lead help clear a review backlog?", "A lead can group overdue cases by risk, coach reviewers on evidence gaps and agree escalation rules with compliance. Track overdue high-risk files and rework together. Hand over the review checklist and quality sampling plan to the operations manager."],
  "ai-governance": ["What can a fractional AI governance lead deliver?", "For an AI assistant reviewing customer files, a lead can define permitted actions, test conflicting evidence and train staff to intervene. Track missed escalations alongside time saved. The bank retains approval authority and receives the test cases for future releases."],
  "risk-controls": ["Can a fractional risk lead improve routine operations without introducing AI?", "Yes. For a reconciliation process, the lead can assign exception owners, define escalation deadlines and coach supervisors on evidence checks. Track aged breaks and repeat errors, then hand the control register and testing schedule to the process owner."],
  "transformation": ["How can fractional leadership help control transformation costs?", "A lead can map onboarding handoffs, remove repeated data entry and pilot a revised process with one team. Compare processing time, errors and cost per completed case before expanding. Skills partners can help train internal supervisors to run the rollout."]
};
const questions: Record<string, string[][]> = {
  "aml-kyc": [
    ["How can a bank review controls against MAS Notice 626?", "Start with one onboarding file. Trace who identified the beneficial owner, verified the evidence and approved exceptions. OMNeXa can map gaps to the applicable requirement, name a control owner and define the evidence needed for retesting."],
    ["What should a sanctions screening review cover?", "Follow a possible match from the initial alert to disposition. Check which identifiers the reviewer compared, why a match was discounted or escalated and whether an independent reviewer can reconstruct the decision."],
    ["How does AUSTRAC Tranche 2 differ from a bank review?", "For newly regulated Australian businesses, first identify which designated services they provide. Then map customer checks, reporting responsibilities and staff training to those services. Singapore banking rules do not determine Australian obligations."],
    ["Which standards apply across markets?", "The Financial Action Task Force (FATF) Recommendations provide a risk-based framework. In India, distinguish Reserve Bank of India (RBI) KYC directions for banks from SEBI AML/CFT obligations for securities intermediaries. In Hong Kong, review the HKMA AML/CFT Guideline for authorised institutions. Confirm scope with local compliance counsel."]
  ],
  "ai-governance": [
    ["Who can help a Singapore bank assess AI governance?", "Dhiraj Kumar leads OMNeXa’s banking advisory. A readiness review starts with a specific decision, the accountable business owner, the data used and the risk of an incorrect answer. The team can then prioritise gaps before launch."],
    ["How can a financial firm review MAS AI risk management guidance?", "Compare the firm’s AI inventory, risk assessments, testing and monitoring records with the applicable MAS guidance. Record the owner, evidence and open actions for each gap. This review supports internal assessment and does not confer regulatory approval."],
    ["What does agentic AI governance look like in KYC?", "Consider an agent that summarises a customer file. Test a case where two documents conflict. The agent should flag the discrepancy, leave the approval pending and show the reviewer both sources. Check the audit record for the reviewer’s decision and rationale."]
  ],
  "risk-controls": [
    ["How do you test a first-line banking control?", "Take a sample of overdue KYC reviews. Compare the escalation deadline with the actual timestamps, identify missed handoffs and agree who will retest the fix. A useful control assessment records the exception, owner, due date and closure evidence."]
  ]
};
const entries = [
  ...specialist,
  {
    "slug": "aml-kyc",
    "title": "AML/KYC and sanctions advisory in Singapore",
    "meta": "AML KYC & Sanctions Advisory Singapore",
    "intro": "OMNeXa helps banks and fintechs review customer due diligence, sanctions screening and first-line AML/KYC controls in Singapore.",
    "challenge": "Policies and control requirements must translate into reliable onboarding, screening, review and escalation. Fragmented ownership or evidence can create gaps between the documented framework and day-to-day execution.",
    "scope": [
      "Customer due diligence (CDD), enhanced due diligence (EDD), beneficial ownership and source of wealth",
      "Sanctions and politically exposed person (PEP) screening, alert review and escalation",
      "Evidence quality, procedure alignment and remediation",
      "First-line ownership, exception escalation and assurance readiness"
    ],
    "outputs": [
      "Prioritised control and process gaps",
      "Practical improvement roadmap",
      "Defined ownership and evidence expectations",
      "Reviewer training plan to reduce repeat file checks and rework"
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
    "title": "AI governance consulting for banks in Singapore",
    "meta": "AI Governance & Agentic AI Consulting for Singapore Banks",
    "intro": "OMNeXa advises Singapore banks and financial firms on responsible AI readiness, agentic AI governance, human oversight and control testing.",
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
      "A practical roadmap for accountable AI adoption",
      "Reusable test cases and staff guidance for future AI releases"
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
      "Control evidence and monitoring recommendations",
      "A supervisor checklist for routine testing without ongoing external support"
    ],
    "q": "Can OMNeXa support risk and control transformation?",
    "answer": "OMNeXa can support focused assessment and project-based advisory across first-line risk and controls, with deliverables agreed to suit the organisation and relevant regulatory context.",
    "related": [
      [
        "AML/KYC and sanctions advisory in Singapore",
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
      "Control and validation considerations for implementation",
      "A pilot cost comparison and handover plan for internal rollout"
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
 const detail = specialist.find(item=>item.slug===slug);
 const answers = [[e.q,e.answer], ...(detail ? [["How can we control engagement costs?",detail.cost]] : [fractionalExamples[slug]]), ...(questions[slug] ?? [])];
 const schema={"@context":"https://schema.org","@graph":[{
   "@type":"FAQPage", "@id":url+"#questions",
   mainEntity:answers.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))
 },{"@type":"Service","@id":url+"#service",name:e.title,description:e.intro,url,provider:{"@id":site+"/#organization"},areaServed:{"@type":"Country",name:"Singapore"}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"OMNeXa",item:site},{"@type":"ListItem",position:2,name:"Enterprise Advisory",item:site+"/advisory"},{"@type":"ListItem",position:3,name:e.title,item:url}]}]};
 return <main className="advisory-detail"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="page-hero section-shell aligned-section"><p className="eyebrow"><a href="/advisory">Enterprise Advisory</a> / Singapore</p><h1>{e.title}</h1><p>{e.intro}</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss your requirements →</a><a className="button secondary" href="/consultancy">Explore advisory engagements →</a></div></section>
 <section className="section-shell aligned-section split-section"><div><p className="eyebrow">{"focus" in e ? "Illustrative scenario · Fictional data" : "The challenge"}</p><h2>{detail?.focus ?? "From intent to effective execution."}</h2></div><div className="copy-stack"><p>{e.challenge}</p><a href="/dhiraj-kumar">Explore our founder's experience →</a></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Engagement scope</p><h2>What we do. What you receive.</h2><p>Keep costs in check with <a href="/advisory#fractional">fractional BFSI leadership</a>. Engage a senior adviser for the days you need, use your existing team for delivery and bring in skills partners for targeted training.</p></div><div className="advisory-scope">
   <article className="corporate-card scope-input">
     <h3>Areas of support</h3>
     <p className="scope-description">What we may review, assess or design with your team.</p>
     <ul className="scope-list">{e.scope.map(item => <li key={item}>{item}</li>)}</ul>
   </article>
   <article className="corporate-card scope-output">
     <h3>Potential deliverables</h3>
     <p className="scope-description">Practical outputs agreed for your engagement.</p>
     <ul className="scope-list">{e.outputs.map(item => <li key={item}>{item}</li>)}</ul>
   </article>
 </div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Questions answered</p><h2>What to expect.</h2></div><div className="faq-grid">{answers.map(([question,answer])=><article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></section>
 {slug==="aml-kyc" && <p className="section-shell">Regulatory references · <a href="https://www.mas.gov.sg/regulation/notices/notice-626">MAS Notice 626 for banks</a> · <a href="https://www.austrac.gov.au/sites/default/files/2025-07/AMLCTF_obligations_factsheet_for_tranche_2_REs.pdf">AUSTRAC Tranche 2 factsheet (PDF)</a></p>}
 {slug==="ai-governance" && <p className="section-shell"><a href="https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions">MAS Guidelines on Artificial Intelligence Risk Management for Financial Institutions</a></p>}
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Related expertise</p><h2>Explore complementary capabilities.</h2><p><a href="/knowledge/regulatory">Regulatory Knowledge Centre →</a> · <a href="/advisory#specialists">All specialist services →</a></p></div><div className="advisory-related">{e.related.map(([label,href])=><a key={href} className="corporate-card" href={href}><span>{label}</span><span aria-hidden="true">→</span></a>)}</div></section></main>;
}

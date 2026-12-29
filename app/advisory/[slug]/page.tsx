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
    [
      "How can a bank review controls against MAS Notice 626?",
      "Start with one onboarding file. Trace who identified the beneficial owner, verified the evidence and approved exceptions. OMNeXa can map gaps to the applicable requirement, name a control owner and define the evidence needed for retesting."
    ],
    [
      "What should a sanctions screening review cover?",
      "Follow a possible match from the initial alert to disposition. Check which identifiers the reviewer compared, why a match was discounted or escalated and whether an independent reviewer can reconstruct the decision."
    ],
    [
      "How does AUSTRAC Tranche 2 differ from a bank review?",
      "For newly regulated Australian businesses, first identify which designated services they provide. Then map customer checks, reporting responsibilities and staff training to those services. Singapore banking rules do not determine Australian obligations."
    ],
    [
      "Which standards apply across markets?",
      "The Financial Action Task Force (FATF) Recommendations provide a risk-based framework. In India, distinguish Reserve Bank of India (RBI) KYC directions for banks from SEBI AML/CFT obligations for securities intermediaries. In Hong Kong, review the HKMA AML/CFT Guideline for authorised institutions. Confirm scope with local compliance counsel."
    ],
    [
      "What is MAS Notice 626 and which institutions does it cover?",
      "MAS Notice 626 sets AML/CFT requirements for banks operating in Singapore. It covers risk assessment, due diligence, record keeping, reporting and internal controls. Other financial institutions should identify the notice applicable to their licence and activities."
    ],
    [
      "How can OMNeXa review CDD and EDD controls?",
      "Review the risk classification, customer and beneficial ownership evidence, source-of-wealth or source-of-funds assessment where applicable, approval rationale and escalation. Agree gaps and retest criteria with the bank’s accountable owners."
    ],
    [
      "What does a transaction monitoring effectiveness review examine?",
      "Assess scenario coverage against the institution’s risk assessment, alert quality, documented investigation, escalation, timely disposition and quality assurance. Agree how to test changes before implementation; avoid relying only on alert volume."
    ],
    [
      "How can a bank measure KYC remediation progress without sacrificing quality?",
      "Track overdue high-risk reviews, repeat quality exceptions, completion and rework together. Sample closed files and require independent closure evidence before classifying an issue as resolved."
    ]
  ],
  "ai-governance": [
    [
      "Who can help a Singapore bank assess AI governance?",
      "Dhiraj Kumar leads OMNeXa’s banking advisory. A readiness review starts with a specific decision, the accountable business owner, the data used and the risk of an incorrect answer. The team can then prioritise gaps before launch."
    ],
    [
      "When do the MAS Guidelines on Artificial Intelligence Risk Management (AIRG) take effect?",
      "MAS published the Guidelines on 7 October 2026, with effect from 7 October 2027. Financial institutions should assess the supervisory expectations against their own AI risk profile and use cases. OMNeXa can support an evidence-based readiness review; the institution retains responsibility for compliance."
    ],
    [
      "What evidence should a financial firm collect for an AI governance readiness review?",
      "Start with an AI use-case inventory, accountable owners, risk assessments, approvals, test results, monitoring and incident-response records. Map each gap to an owner, action and retest date. The scope should reflect the institution’s AI risks and applicable guidance."
    ],
    [
      "How can a bank apply MAS FEAT principles to AI-assisted customer decisions?",
      "Fairness, Ethics, Accountability and Transparency (FEAT) can inform the design of tests for uneven outcomes, explainability, decision ownership and review routes. For example, document how a human reviewer can challenge an AI recommendation and check that the final decision can be reconstructed."
    ],
    [
      "How do ISO/IEC 42001 and the NIST AI Risk Management Framework support AI governance?",
      "ISO/IEC 42001:2023 specifies requirements for an AI management system. NIST AI RMF 1.0 provides the Govern, Map, Measure and Manage functions for managing AI risk. A financial institution can use relevant elements alongside applicable local requirements; neither replaces MAS guidance."
    ],
    [
      "What does an OMNeXa responsible AI readiness assessment deliver?",
      "Agree a workflow and scope, map decisions and accountable owners, review supporting evidence, and test plausible failures and human intervention. Potential outputs include a gap register, control requirements, prioritised test scenarios and an action roadmap. This is advisory support, not certification or regulatory approval."
    ],
    [
      "What does agentic AI governance look like in KYC?",
      "Consider an agent that summarises a customer file. Test a case where two documents conflict. The agent should flag the discrepancy, leave the approval pending and show the reviewer both sources. Check the audit record for the reviewer’s decision and rationale."
    ]
  ],
  "risk-controls": [
    [
      "How do you test a first-line banking control?",
      "Take a sample of overdue KYC reviews. Compare the escalation deadline with the actual timestamps, identify missed handoffs and agree who will retest the fix. A useful control assessment records the exception, owner, due date and closure evidence."
    ],
    [
      "What is operational risk management in banking?",
      "Operational risk management identifies, assesses, monitors and addresses the risks arising from business processes, people, systems and external events. The institution should align its approach with its risk profile and appropriate oversight."
    ],
    [
      "How can OMNeXa help strengthen first-line controls?",
      "Begin with a process and its accountable owner. Map key risks, control objectives, evidence, exception handling and testing criteria. Agree actions and remediation ownership with the relevant teams."
    ],
    [
      "What should a risk and control self-assessment include?",
      "An RCSA can connect material risks to controls, assess design and operation, record residual risk and assign remediation actions with due dates. The specific method should align with the institution’s own governance framework."
    ],
    [
      "How can banks assess the effectiveness of an operational control?",
      "Agree the population, sample, expected evidence and exception definition before testing. Record each exception, responsible owner, corrective action and independent retest outcome."
    ],
    [
      "What can a fractional banking risk adviser deliver?",
      "A focused engagement can produce a risk and control map, test scenarios, an evidence-based gap register, and a phased remediation roadmap. The institution retains operational and regulatory accountability."
    ]
  ]
};
const regulatoryReview: Record<string, {title:string;desc:string;cards:{title:string;body:string;url:string;label:string}[]}> = {
  "ai-governance": {
    "title": "AI risk management in Singapore financial services",
    "desc": "Prepare for the MAS Guidelines on Artificial Intelligence Risk Management, published 7 October 2026 and effective 7 October 2027. The review topics below provide practical starting points, not a regulatory determination.",
    "cards": [
      {
        "title": "MAS AI risk management guidelines",
        "body": "Connect the institution’s AI use cases, risks, lifecycle controls and oversight to accountable owners and reviewable evidence.",
        "url": "https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions",
        "label": "MAS official guidelines →"
      },
      {
        "title": "MAS FEAT principles",
        "body": "Consider fairness, ethics, accountability and transparency in AI-assisted decisions and independent review.",
        "url": "https://www.mas.gov.sg/publications/monographs-or-information-paper/2018/feat",
        "label": "MAS FEAT source →"
      },
      {
        "title": "ISO/IEC 42001:2023",
        "body": "Consider how AI policies, objectives and continual improvement fit the organisation’s AI management system.",
        "url": "https://www.iso.org/standard/42001",
        "label": "ISO standard overview →"
      },
      {
        "title": "NIST AI RMF 1.0",
        "body": "Use Govern, Map, Measure and Manage as risk management functions where relevant to the institution’s context.",
        "url": "https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf",
        "label": "NIST framework →"
      }
    ]
  },
  "aml-kyc": {
    "title": "MAS Notice 626 and financial crime control readiness",
    "desc": "Focus on measurable control effectiveness, evidence and accountable ownership. Singapore bank requirements do not automatically apply to other regulated entities.",
    "cards": [
      {
        "title": "MAS Notice 626 – bank AML/CFT requirements",
        "body": "Review the current notice and map applicable requirements to approved procedures, responsible owners and test evidence.",
        "url": "https://www.mas.gov.sg/regulation/notices/notice-626",
        "label": "Official MAS Notice 626 →"
      },
      {
        "title": "Customer due diligence and ongoing monitoring",
        "body": "Review beneficial ownership evidence, risk-based review triggers and quality assurance. Confirm the relevant amendments and applicability.",
        "url": "https://www.mas.gov.sg/-/media/amld-amendments---30-june-2025/guidelines-to-mas-notice-626.pdf",
        "label": "MAS guidelines to Notice 626 (PDF) →"
      },
      {
        "title": "Illustrative transaction monitoring review",
        "body": "Using synthetic cases, examine the control objective, alert investigation rationale and escalation. Record test evidence and unresolved gaps.",
        "url": "",
        "label": ""
      }
    ]
  },
  "risk-controls": {
    "title": "Operational risk management and control assurance",
    "desc": "Start with the institution's own control framework and relevant MAS guidance. Translate the requirements into actionable review questions.",
    "cards": [
      {
        "title": "MAS operational risk management guidance",
        "body": "Consider the institution’s risk framework, management information and escalation arrangements alongside its own policies.",
        "url": "https://www.mas.gov.sg/-/media/mas/resource/bd-regs/guidelines-on-risk-management-practices--operational-risk.pdf",
        "label": "Official MAS operational risk guidance (PDF) →"
      },
      {
        "title": "RCSA and control testing",
        "body": "Map risks to control objectives, owners, evidence and testing criteria; calibrate assessments across teams.",
        "url": "",
        "label": ""
      },
      {
        "title": "Operational resilience and remediation",
        "body": "Use a fictional disruption or control failure to assess ownership, continuity arrangements, recovery evidence and retesting.",
        "url": "",
        "label": ""
      }
    ]
  }
};
const entries = [
  ...specialist,
  {
    "slug": "aml-kyc",
    "title": "AML/KYC and MAS Notice 626 advisory in Singapore",
    "meta": "AML/KYC and MAS Notice 626 advisory in Singapore",
    "intro": "OMNeXa supports banks and regulated enterprises with risk-based KYC, financial crime controls, transaction monitoring review and remediation. Scope depends on the applicable jurisdiction and institution.",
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
    "intro": "OMNeXa advises Singapore banks and financial institutions on MAS AI risk management readiness, responsible and agentic AI governance, human oversight and evidence-led control testing.",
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
    "title": "Banking operational risk and first-line controls consulting in Singapore",
    "meta": "Banking operational risk and first-line controls consulting in Singapore",
    "intro": "OMNeXa provides banking risk advisory for operational risk management, first-line control effectiveness, risk and control self-assessment (RCSA), monitoring and remediation.",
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
 const review = regulatoryReview[slug];
 const answers = [[e.q,e.answer], ...(detail ? [["How can we control engagement costs?",detail.cost]] : [fractionalExamples[slug]]), ...(questions[slug] ?? [])];
 const schema={"@context":"https://schema.org","@graph":[{
   "@type":"FAQPage", "@id":url+"#questions",
   mainEntity:answers.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))
 },{"@type":"Service","@id":url+"#service",name:e.title,description:e.intro,url,provider:{"@id":site+"/#organization"},areaServed:{"@type":"Country",name:"Singapore"}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"OMNeXa",item:site},{"@type":"ListItem",position:2,name:"Enterprise Advisory",item:site+"/advisory"},{"@type":"ListItem",position:3,name:e.title,item:url}]}]};
 return <main className="advisory-detail"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="page-hero section-shell aligned-section"><h1>{e.title}</h1><p>{e.intro}</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss your requirements →</a><a className="button secondary" href="/consultancy">Explore advisory engagements →</a></div></section>
 <section className="section-shell aligned-section split-section"><div><p className="eyebrow">{"focus" in e ? "Illustrative scenario · Fictional data" : "The challenge"}</p><h2>{detail?.focus ?? "What needs to change?"}</h2></div><div className="copy-stack"><p>{e.challenge}</p></div></section>
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Engagement scope</p><h2>Scope and deliverables</h2><p>Keep costs in check with <a href="/advisory#fractional">fractional BFSI leadership</a>. Engage a senior adviser for the days you need, use your existing team for delivery and bring in skills partners for targeted training.</p></div><div className="advisory-scope">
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
 {review && <section className="section-shell aligned-section preview-section"><div className="section-heading"><h2>{review.title}</h2><p>{review.desc}</p></div><div className="faq-grid">{review.cards.map(card=><article key={card.title}><h3>{card.title}</h3><p>{card.body}</p>{card.url && <a href={card.url} target="_blank" rel="noopener noreferrer">{card.label}</a>}</article>)}</div><p>Official sources checked 29 December 2026. OMNeXa provides advisory support, not regulatory approval or certification.</p><div className="hero-actions"><a className="button primary" href="/contact">Discuss a readiness review →</a>{slug==="ai-governance" && <a className="button secondary" href="/advisory/agentic-ai-governance">Explore agent oversight testing →</a>}</div></section>}
 <section className="section-shell aligned-section preview-section"><div className="section-heading"><p className="eyebrow">Related expertise</p><h2>Related services</h2><p><a href="/knowledge/regulatory">Regulatory Knowledge Centre →</a> · <a href="/advisory#specialists">All specialist services →</a></p></div><div className="advisory-related">{e.related.map(([label,href])=><a key={href} className="corporate-card" href={href}><span>{label}</span><span aria-hidden="true">→</span></a>)}</div></section></main>;
}

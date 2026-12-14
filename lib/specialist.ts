export const specialist = [
  {
    slug: "mas-626-compliance",
    title: "MAS Notice 626 readiness for Singapore banks",
    intro: "Review how a banking team translates its AML/CFT procedures into onboarding decisions, ownership checks and evidence for internal review.",
    focus: "Can a reviewer reconstruct the onboarding decision?",
    challenge: "A company names two shareholders. A later ownership chart introduces a holding company. The reviewer must reconcile the records before relying on the ownership assessment. Which document changed the decision, and who checked it?",
    scope: ["Trace a fictional onboarding file through maker and checker review", "Compare evidence requirements with bank-approved procedures", "Identify unclear escalation paths for conflicting information"],
    outputs: ["A control map connecting evidence to decisions", "A prioritised gap log with owners and retest criteria", "A worked example for staff coaching"],
    q: "Does this provide MAS certification?",
    answer: "No. This is an operational review. The bank and its qualified advisers determine legal applicability and retain responsibility for compliance.",
    cost: "Start with one customer segment and reuse the review template before commissioning a wider assessment.",
    related: [["AML/KYC advisory","/advisory/aml-kyc"],["NeXaAML overview","/work/nexaaml"]]
  },
  {
    slug: "sanctions-screening",
    title: "Sanctions screening and alert review",
    intro: "Help financial crime teams assess the quality of alert decisions, escalation procedures and reviewer training across customer screening operations.",
    focus: "What evidence supports an alert decision?",
    challenge: "Two customers share a similar name with a listed person. One record has complete identity details and the other has gaps. A supervisor compares how analysts document uncertainty and escalate incomplete records under the firm’s policy.",
    scope: ["Review sample case narratives against internal guidance", "Map handoffs between operations and sanctions specialists", "Identify training needs through reviewer calibration"],
    outputs: ["A decision record template for analysts", "A quality review checklist and escalation map", "A coaching exercise using synthetic alerts"],
    q: "How can we measure review quality?",
    answer: "Track reopened cases, missing evidence and disagreement between reviewers alongside processing time. These measures help distinguish faster handling from better decisions.",
    cost: "Train supervisors to run recurring calibration sessions using a reusable set of synthetic cases.",
    related: [["AML/KYC and sanctions","/advisory/aml-kyc"],["First-line controls","/advisory/risk-controls"]]
  },
  {
    slug: "fractional-compliance-leadership",
    title: "Fractional compliance leadership for financial firms",
    intro: "Engage a senior adviser for agreed days or milestones to guide a remediation project, coach managers and prepare the internal team for handover.",
    focus: "Who leads the work between steering meetings?",
    challenge: "A financial firm has a capable operations team but no project lead for overdue reviews. A fractional adviser organises the backlog, agrees priorities with the accountable owner and coaches a manager to run the weekly review.",
    scope: ["Agree time, responsibilities and reserved decisions", "Set milestones and escalation arrangements", "Match skills gaps to coaching or partner training"],
    outputs: ["A written mandate and decision matrix", "A reporting pack for milestones and unresolved risks", "A handover plan with an internal owner"],
    q: "Can a fractional adviser replace a statutory compliance officer?",
    answer: "This offer covers advisory and project leadership. It does not include a statutory appointment, delegated regulatory sign-off or transfer of the firm’s accountability.",
    cost: "Compare adviser days, internal staffing, training and follow-up on the same scope. For parallel projects a dedicated team may be more economical.",
    related: [["Compare engagement models","/advisory#fractional"],["Banking process improvement","/advisory/banking-operational-efficiency"]]
  },
  {
    slug: "agentic-ai-governance",
    title: "Agentic AI governance for banking workflows",
    intro: "Define what an AI agent may read, recommend and change. Test approval boundaries and exceptions before a financial institution authorises live use.",
    focus: "Can the agent change a customer record?",
    challenge: "An onboarding agent finds two conflicting addresses. It may summarise the discrepancy, but an authorised reviewer must resolve it. The team checks that the record stays unchanged and the reviewer can trace both sources.",
    scope: ["Map permitted actions and accountable owners", "Design tests for missing evidence and rejected approvals", "Review intervention, recovery and audit records"],
    outputs: ["An agent permissions matrix", "Test cases with expected outcomes and review evidence", "A release checklist and staff intervention exercise"],
    q: "How does the team test human oversight?",
    answer: "Give reviewers a plausible incorrect recommendation. Check whether they can withhold approval, correct the record and explain the final decision from the evidence.",
    cost: "Test one workflow using fictional records. Retain the scenarios as regression tests when tools or models change.",
    related: [["AI governance advisory","/advisory/ai-governance"],["NeXaSetu overview","/work/nexasetu"],["NeXaLead overview","/work/nexalead"]]
  },
  {
    slug: "banking-operational-efficiency",
    title: "Banking operational efficiency and process improvement",
    intro: "Find avoidable work in onboarding, reconciliation and exception handling. Compare costs and control quality before expanding a change or investing in AI.",
    focus: "Where does the queue actually build up?",
    challenge: "A reconciliation team repeatedly sends cases back for the same missing reference. Instead of adding another approval, the team pilots a clearer intake form and compares incomplete cases across two comparable periods.",
    scope: ["Map waiting time, rework and approval points", "Separate necessary checks from duplicate data entry", "Agree a limited pilot with operational and risk owners"],
    outputs: ["A process map identifying repeated work", "A baseline for time, cost per case and error rates", "A rollout decision with staff training and control checks"],
    q: "Does the project require automation?",
    answer: "No. Simplifying a form, clarifying ownership or adjusting training may resolve the problem. Consider automation only after comparing its operating cost and risks with the simpler process.",
    cost: "Include implementation, staff time, maintenance and exception handling in the comparison. Count a saving only after verifying the change.",
    related: [["Banking transformation","/advisory/transformation"],["Risk and controls","/advisory/risk-controls"]]
  }
].map(item => ({...item, meta:item.title}));

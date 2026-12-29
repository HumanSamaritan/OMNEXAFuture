import { specialist } from "@/lib/specialist";
import styles from "./centre.module.css";

export const metadata = {
  title: "Regulatory Knowledge Centre | AI Risk, AML and Operational Risk",
  description: "Explore official MAS, AUSTRAC, RBI, SEBI, HKMA and FATF references with practical questions for AI governance, operational risk and financial crime teams.",
  alternates: {canonical:"/knowledge/regulatory"}
};

const guides = [
  ["Singapore · Financial institutions","MAS AI Risk Management Guidelines","Prepare an AI inventory, accountable decision rights, test evidence and incident monitoring.","Can an owner identify the evidence and stop an agent’s unauthorised action?","https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions","ai-governance"],
  ["Singapore · Financial institutions","MAS operational risk management","Map operational risks to owners, controls and evidence.","Can a control owner demonstrate design and operating effectiveness?","https://www.mas.gov.sg/-/media/mas/resource/bd-regs/guidelines-on-risk-management-practices--operational-risk.pdf","risk-controls"],
  ["Singapore · Banks","MAS Notice 626 guidelines","Review risk-based due diligence and ongoing monitoring against the applicable provisions.","Can the reviewer reconstruct the evidence and approval rationale?","https://www.mas.gov.sg/-/media/amld-amendments---30-june-2025/guidelines-to-mas-notice-626.pdf","aml-kyc"],
  ["Singapore · Banks","MAS Notice 626","Start with the bank’s customer due diligence procedure. Trace one change in beneficial ownership from the original evidence to the reviewer’s decision.","Can another reviewer tell which ownership document was relied on and why?","https://www.mas.gov.sg/regulation/notices/notice-626","mas-626-compliance"],
  ["Australia · Designated services","AUSTRAC Tranche 2","For operational planning, identify the exact service supplied and who provides it. Ask a qualified adviser to confirm coverage before designing checks.","Which team collects customer evidence when a client requests several services?","https://www.austrac.gov.au/sites/default/files/2025-07/AMLCTF_obligations_factsheet_for_tranche_2_REs.pdf","aml-kyc"],
  ["India · Commercial banks","RBI KYC Directions","Select the Reserve Bank of India directions for the institution type. Compare the current version with the procedure used by frontline teams for customer updates.","Who resolves a discrepancy between an existing record and new identity evidence?","https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13141","risk-controls"],
  ["India · Securities intermediaries","SEBI AML/CFT guidance","Use the securities market intermediary’s own regulatory framework when reviewing account opening. Check the circular and subsequent changes before relying on a procedure.","Can onboarding and surveillance teams trace who owns an unresolved exception?","https://www.sebi.gov.in/legal/master-circulars/jun-2024/guidelines-on-anti-money-laundering-aml-standards-and-combating-the-financing-of-terrorism-cft-obligations-of-securities-market-intermediaries-under-the-prevention-of-money-laundering-act-2002-a-_83942.html","aml-kyc"],
  ["Hong Kong · Authorised institutions","HKMA AML/CFT Guideline","Use the Hong Kong Monetary Authority guideline as a starting point for comparing local procedures with group policy. Check later circulars for the topic under review.","If a customer’s risk profile changes, who records the rationale for the next review?","https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20230525-4-EN/AML-2.pdf","risk-controls"],
  ["International · Standards","FATF Recommendations","The Financial Action Task Force sets international standards. Map a relevant recommendation to applicable local rules before designing the control.","Which local requirement supports the control, and how does the team check that it works?","https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html","fractional-compliance-leadership"]
];

export default function Centre(){
 return <main className={styles.centre}>
   <header>
    <h1>Regulatory Knowledge Centre</h1>
    <p>Explore regulatory sources and practical questions across AI governance, operational risk and financial crime.</p>

    <aside>For education only. These questions are OMNeXa examples. Check current amendments, effective dates and applicability with qualified local advisers before acting.</aside>
   </header>
   <div className={styles.grid}>{guides.map(([region,title,body,question,url,slug])=>
     <article key={title} className="corporate-card"><p className={styles.label}>{region}</p><h2>{title}</h2><p>{body}</p>
     <strong>{question}</strong><div className={styles.actions}><a href={url}>Official source{url.endsWith(".pdf")?" (PDF)":""} ↗</a><a href={"/advisory/"+slug}>Related advisory →</a></div></article>)}</div>
   <small>Source links originally compiled 15 December 2026; new Singapore references reviewed 29 December 2026. Check current official amendments before relying on a requirement.</small><h2>Specialist advisory</h2>
   <div className={styles.links}>{specialist.map(s=><a key={s.slug} href={"/advisory/"+s.slug}>{s.title} →</a>)}</div>
   <a className="button primary" href="/contact">Discuss a workflow</a>
 </main>
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceSegments, products } from "@/lib/product-data";
import { serviceEditorial } from "@/lib/service-editorial";
import styles from "./service-detail.module.css";
const base = "https://www.omnexagoc.com";
type Props = { params: Promise<{ slug: string }> };
const titles = ["Career Guidance & Education Pathways", "AML, KYC, Sanctions & Banking Transformation Advisory", "Sustainability & ESG Consulting", "Responsible AI & Robotics Consulting", "Wellbeing & Conscious Leadership"];
export function generateStaticParams(){return serviceSegments.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const i=serviceSegments.findIndex(s=>s.slug===slug);if(i<0)return {};
 const url=base+"/services/"+slug;const title=titles[i]+" | Singapore";const description=serviceEditorial[i].intro;
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website"}};
}
export default async function ServicePage({params}:Props){
 const {slug}=await params;const i=serviceSegments.findIndex(s=>s.slug===slug);if(i<0)notFound();
 const segment=serviceSegments[i];const editorial=serviceEditorial[i];const url=base+"/services/"+slug;
 const related=products.filter(p=>p.serviceSlug===slug||(i===0&&p.slug==="nexasetu"));
 const questions=[...editorial.faq,["How can I get started?","Start with a discovery conversation to define needs, scope and expected outcomes. Review consultancy options or contact OMNeXa."]];
 const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","@id":url+"#service",name:titles[i],description:editorial.intro,url,provider:{"@id":base+"/#organization"},areaServed:"Global"},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name:"Services",item:base+"/services"},{"@type":"ListItem",position:3,name:titles[i],item:url}]},{"@type":"FAQPage",mainEntity:questions.map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))}]};
 return <main className={styles.page}>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 <section className={styles.hero}><div className={styles.shell}><nav aria-label="Breadcrumb" className={styles.crumb}><a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span><span aria-current="page">{segment.shortTitle}</span></nav><div className={styles.heroGrid}><div><p className={styles.eyebrow}>OMNeXa · Singapore</p><h1>{titles[i]}</h1><p className={styles.lead}>{editorial.intro}</p><div className={styles.actions}><a className="button primary" href="/consultancy">Explore consultancy →</a><a className="button secondary" href="/contact">Discuss your needs</a></div></div><aside className={`${styles.outcome} corporate-card`}><p className={styles.eyebrow}>Intended outcome</p><h2>{editorial.outcome}</h2>{i === 1 || i === 3 ? <p>Control project costs with <a href="/advisory#fractional">fractional leadership</a>. Book senior oversight for key decisions and use skills partners to train your team for ongoing delivery.</p> : <p>Every engagement begins with your context and a defined scope.</p>}</aside></div></div></section>
 <section className={styles.section}><div className={styles.shell}><div className={styles.heading}><p className={styles.eyebrow}>Our capabilities</p><h2>How we can help</h2></div><div className={styles.capGrid}>{editorial.caps.map(([title,description],j)=><article className={`${styles.cap} corporate-card`} key={title}><span className={styles.number}>{j+1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>
 <section className={styles.faqSection}><div className={styles.shell}><div className={styles.faqLayout}><div className={styles.heading}><p className={styles.eyebrow}>Frequently asked questions</p><h2>Common questions</h2><p>Practical answers to help you evaluate the right next step.</p></div><div className={styles.faqList}>{questions.map(([question,answer])=><article className={styles.answer} key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></div></div></section>
 {related.length>0&&<section className={styles.section}><div className={styles.shell}><div className={styles.heading}><p className={styles.eyebrow}>Our ecosystem</p><h2>Related products and initiatives</h2></div><div className={styles.products} data-count={Math.min(related.length,4)}>{related.map(p=><article className={`${styles.product} corporate-card`} key={p.slug}><p className={styles.status} data-live={p.status==="Live"}>{p.status}</p><h3>{p.name}</h3><p>{p.oneLiner}</p><a href={"/work/"+p.slug}>Explore {p.name} →</a></article>)}</div></div></section>}
 <section className={styles.insights}><div className={styles.shell}><div className={styles.heading}><p className={styles.eyebrow}>Explore further</p><h2>Related insights</h2></div><div className={styles.insightGrid}><a href="/convergence-brief"><strong>The Convergence Brief</strong><span>Perspectives on AI, work and governance →</span></a><a href="/knowledge"><strong>Knowledge guide</strong><span>Understand OMNeXa’s approach →</span></a><a href="/services"><strong>All services</strong><span>Explore our consulting capabilities →</span></a></div></div></section></main>;
}

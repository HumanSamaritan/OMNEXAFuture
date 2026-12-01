import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceSegments, products } from "@/lib/product-data";
import { services } from "@/lib/site-data";
const base = "https://www.omnexagoc.com";
type Props = { params: Promise<{ slug: string }> };
const titles = ["Career Guidance & Education Pathways", "AML, KYC, Sanctions & Banking Transformation Advisory", "Sustainability & ESG Consulting", "Responsible AI & Robotics Consulting", "Wellbeing & Conscious Leadership"];
export function generateStaticParams(){ return serviceSegments.map(s=>({slug:s.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const i=serviceSegments.findIndex(s=>s.slug===slug); if(i<0) return {};
 const url=base+"/services/"+slug; const title=titles[i]+" | Singapore"; const description=serviceSegments[i].description;
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website"}};
}
export default async function ServicePage({params}:Props){
 const {slug}=await params;const i=serviceSegments.findIndex(s=>s.slug===slug);if(i<0)notFound();
 const segment=serviceSegments[i];const service=services[i];const url=base+"/services/"+slug;
 const related=products.filter(p=>p.serviceSlug===slug);
 const questions=[{question:"What does OMNeXa offer in "+segment.shortTitle+"?",answer:service.summary},{question:"What can an engagement cover?",answer:service.bullets.join("; ")+"."},{question:"How can I get started?",answer:"Start with a discovery conversation to define your needs, scope and expected outcomes. Review the consultancy options or contact OMNeXa."}];
 const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","@id":url+"#service",name:titles[i],description:service.summary,url,provider:{"@id":base+"/#organization"},areaServed:"Global"},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name:"Services",item:base+"/services"},{"@type":"ListItem",position:3,name:titles[i],item:url}]},{"@type":"FAQPage",mainEntity:questions.map(q=>({"@type":"Question",name:q.question,acceptedAnswer:{"@type":"Answer",text:q.answer}}))}]};
 return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><section className="page-hero section-shell aligned-section"><p><a href="/">Home</a> / <a href="/services">Services</a></p><p className="eyebrow">OMNeXa · Singapore</p><h1>{titles[i]}</h1><p>{service.summary}</p><div className="hero-actions"><a className="button primary" href="/consultancy">Explore consultancy →</a><a className="button secondary" href="/contact">Discuss your needs</a></div></section><section className="section-shell aligned-section preview-section"><div className="section-heading"><h2>How we can help</h2></div><div className="service-preview-grid">{service.bullets.map((b,j)=><article className="service-card" key={b}><p className="eyebrow">Capability {j+1}</p><h3>{b}</h3></article>)}</div></section><section className="section-shell aligned-section preview-section"><div className="section-heading"><h2>Common questions</h2></div><div className="faq-grid">{questions.map(q=><article key={q.question}><h3>{q.question}</h3><p>{q.answer}</p></article>)}</div></section>{related.length>0&&<section className="section-shell aligned-section preview-section"><div className="section-heading"><h2>Related products and initiatives</h2></div><div className="service-preview-grid">{related.map(p=><article className="service-card" key={p.slug}><h3>{p.name}</h3><p>{p.oneLiner}</p><p>{p.status}</p><a href={"/work/"+p.slug}>Explore {p.name} →</a></article>)}</div></section>}<section className="section-shell aligned-section preview-section"><h2>Related insights</h2><p><a href="/convergence-brief">The Convergence Brief</a> · <a href="/knowledge">Knowledge guide</a> · <a href="/services">All services</a></p></section></main>;
}

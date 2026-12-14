import type { Metadata } from "next";
import { videos, videoCategories } from "@/lib/videos";
export const metadata: Metadata = { title: "OMNeXa Video Hub | AI, Robotics, Shorts & Wellbeing", description: "Watch official OMNeXa Pte. Ltd. videos on skills, career opportunities, responsible AI, HMS, NeXaVirama and NeXaKriya. Find YouTube videos and social publication links.", alternates: { canonical: "/videos" } };
export default function VideosPage() {
 const catalogue = videos.filter(v=>v.slug!=="nexavirama-powered-by-omnexa");
 const latest = catalogue.slice(0,6);
 const archive = catalogue.slice(6);
 const groups = [
   {category:"Latest on YouTube",items:latest},
   ...videoCategories.map(category=>({category,items:archive.filter(v=>v.category===category)}))
 ].filter(group=>group.items.length);
 return <main className="editorial-videos"><section className="page-hero section-shell aligned-section"><p className="eyebrow">OMNeXa Pte. Ltd. · Official videos</p><h1>OMNeXa Video Hub</h1><p>Explore our latest videos and Shorts on human-centred AI, robotics, governance, careers and wellbeing. Each video has its own watch page, summary and product link.</p><p><a href="https://www.youtube.com/@OMNeXa-v1" target="_blank" rel="noreferrer">YouTube channel</a> · <a href="https://sg.linkedin.com/company/https-www.omnexagoc.com" target="_blank" rel="noreferrer">OMNeXa on LinkedIn</a> · <a href="https://www.instagram.com/omnexagoc/" target="_blank" rel="noreferrer">Instagram @omnexagoc</a> · <a href="https://www.facebook.com/reel/2334629940690089" target="_blank" rel="noreferrer">Facebook</a> · <a href="https://x.com/OMNeXaGoc" target="_blank" rel="noreferrer">X @OMNeXaGoc</a></p></section>
 {groups.map(({category,items},index)=><section id={category === "Skills, Jobs & Career Opportunities" ? "skills-careers" : category.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="section-shell aligned-section preview-section" key={category}>
   <h2>{category}</h2>
   {index===0 && <p><a href="https://www.youtube.com/@OMNeXa-v1/shorts" target="_blank" rel="noopener noreferrer">Watch all Shorts on YouTube →</a></p>}
   <div className="video-media-grid">{items.map(v=><article className="video-media-card" key={v.slug}>
    <a href={`/videos/${v.slug}`}><img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt={v.title} loading="lazy" style={{display:"block",width:"100%",aspectRatio:"16/9",objectFit:"cover"}}/></a>
    <div className="video-media-copy">
     <p className="publication-meta">{/#shorts/i.test(v.title) ? "Short" : "Video"} · {new Date(v.uploadDate).toLocaleDateString("en-SG",{timeZone:"Asia/Singapore",day:"numeric",month:"short",year:"numeric"})}</p>
     <h3><a href={`/videos/${v.slug}`}>{v.title.replace(/\s*#shorts/i,"")}</a></h3>
     <p>{v.description}</p><a href={`/videos/${v.slug}`}>Watch video and read summary →</a>
    </div>
   </article>)}</div>
 </section>)}
 <section className="section-shell aligned-section preview-section editorial-video-faq"><h2>About OMNeXa’s videos</h2><div className="editorial-faq"><article><h3>Who creates these videos?</h3><p>These videos are published by OMNeXa Pte. Ltd., a Singapore company exploring human capability, responsible technology, education and wellbeing.</p></article><article><h3>How can I collaborate with OMNeXa?</h3><p>Students, educators, employers, technology partners and collaborators can <a href="/contact">contact OMNeXa</a> to discuss education, skills, careers, human-centred technology, health and wellness, Physical AI education and robotics creator collaborations. Physical AI educators and robotics creators are welcome.</p></article><article><h3>Where can I watch?</h3><p>Watch the videos on their individual pages or visit OMNeXa’s YouTube channel and Instagram profile.</p></article></div></section></main>;
}

import type { Metadata } from "next";
import Image from "next/image";
import { newYearVideo, videos } from "@/lib/videos";
import { canonicalIssues } from "@/lib/publications";

const siteUrl = "https://www.omnexagoc.com";

export const metadata: Metadata = {
  title: "Media Centre | News, Events & Insights",
  description:
    "Official OMNeXa Pte. Ltd. news, media coverage, New Year 2027 film, video hub, brand assets and speaking engagements featuring founder Dhiraj Kumar in Singapore.",
  alternates: { canonical: "/media" },
  openGraph: {
    title: "OMNeXa Media & Insights Centre",
    description:
      "Official visual assets and accurate identity guidance for OMNeXa Pte. Ltd. and founder Dhiraj Kumar.",
    url: `${siteUrl}/media`,
    type: "website",
    images: [
      {
        url: "/omnexa-driver-home.jpg",
        width: 1254,
        height: 1254,
        alt: "OMNeXa visual representing human capability, artificial intelligence and robotics guided by human values"
      }
    ]
  }
};

const brandAssets = [
  {
    name: "Dhiraj Kumar — official founder portrait",
    src: "/dhiraj-founder.png",
    width: 1254,
    height: 1254,
    alt: "Dhiraj Kumar, Founder and CEO of OMNeXa Pte. Ltd. in Singapore",
    caption: "Dhiraj Kumar, Founder & CEO, OMNeXa Pte. Ltd., Singapore",
    downloadName: "dhiraj-founder.png"
  },
  {
    name: "OMNeXa — official logo and brand mark",
    src: "/omnexa-logo.png",
    width: 1522,
    height: 852,
    alt: "Official OMNeXa Pte. Ltd. logo and brand mark",
    caption: "OMNeXa Pte. Ltd. — Where Consciousness Meets Intelligence",
    downloadName: "omnexa-logo.png"
  },
  {
    name: "OMNeXa — human capability and intelligent technology",
    src: "/omnexa-driver-home.jpg",
    width: 1254,
    height: 1254,
    alt: "OMNeXa visual representing human capability, artificial intelligence and robotics guided by human values",
    caption:
      "OMNeXa visual representing human capability, artificial intelligence and robotics guided by human values",
    downloadName: "omnexa-driver-home.jpg"
  }
];

const educationVideos = [
  {
    id: "AAXIhhUcIXw",
    title: "Future Plus Education festival — media coverage",
    sourceTitle: "ଫ୍ୟୁଚର ପ୍ଲସ ଏଜୁକେଶନ ର ଶିକ୍ଷା ମହୋତ୍ସବ",
    description:
      "Odia media coverage of the Future Plus Education festival and its focus on education, career awareness and community participation in Rourkela.",
    youtubeUrl: "https://www.youtube.com/watch?v=AAXIhhUcIXw"
  },
  {
    id: "4zQucrg7mc4",
    title: "Future Plus career-guidance event in Rourkela",
    sourceTitle: "राउरकेला में फ्यूचर प्लस एजुकेशन का भव्य करियर गाइडेंस इवेंट",
    description:
      "Hindi media coverage of the Future Plus Education career-guidance event in Rourkela, including Dhiraj Kumar’s participation and education-focused outreach.",
    youtubeUrl: "https://www.youtube.com/watch?v=4zQucrg7mc4"
  }
];

const mediumFeature = {
  title: "From Global Banking Leadership to Human-Centred AI: Dhiraj Kumar and OMNeXa at Singapore FinTech Festival 2026",
  url: "https://medium.com/@gopi_42628/from-global-banking-leadership-to-human-centred-ai-dhiraj-kumar-and-omnexa-at-singapore-fintech-4d36a80046f5",
  description: "A Medium feature on the founder journey of Dhiraj Kumar, OMNeXa’s human-centred AI vision and its participation at Singapore FinTech Festival 2026."
};

const allAboutDataFeature = {
  title: "Dhiraj Kumar on AI in enterprise transformation",
  url: "https://www.allaboutdata.net/post/dhiraj-kumar-ai-in-enterprise-spotlight-stories",
  description: "All About Data featured Dhiraj Kumar’s perspectives following his contribution as a featured speaker at its 10 December 2026 year-end workshop. The organiser confirmed publication on 29 December 2026."
};

const speakingEvent = {
  title: "Agentic AI for You #22: Master Your Workflow. Shape Your Horizon",
  url: "https://www.allaboutdata.net/event-details/agentic-ai-for-you-22",
  announcement: "https://www.linkedin.com/feed/update/urn:li:activity:7534236336749215745/",
  description: "All About Data featured Dhiraj Kumar’s perspectives following his participation as a featured speaker at its year-end ‘Agentic AI for You #22: Master Your Workflow. Shape Your Horizon’ workshop on 10 December 2026. The organiser shared a note of appreciation on 21 December and confirmed the article’s publication on 29 December."
};

const imageObjects = [
  ...brandAssets.map((asset) => ({
    "@type": "ImageObject",
    name: asset.name,
    contentUrl: `${siteUrl}${asset.src}`,
    url: `${siteUrl}${asset.src}`,
    width: asset.width,
    height: asset.height,
    caption: asset.caption
  })),
  ...canonicalIssues.map((issue) => ({
    "@type": "ImageObject",
    name: `${issue.title} — ${issue.issue}`,
    contentUrl: `${siteUrl}/convergence-brief/${issue.slug}/opengraph-image`,
    url: `${siteUrl}/convergence-brief/${issue.slug}/opengraph-image`,
    width: 1200,
    height: 630,
    caption: `${issue.title} — ${issue.issue} of The Convergence Brief by OMNeXa`
  }))
];

const mediaSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/media#collection`,
  url: `${siteUrl}/media`,
  name: "OMNeXa Media & Insights Centre",
  description:
    "Official images, video coverage and identity guidance for OMNeXa Pte. Ltd. and founder Dhiraj Kumar.",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  primaryImageOfPage: { "@id": `${siteUrl}/#primary-image` },
  hasPart: [...imageObjects, { "@type": "WebPage", "@id": `${siteUrl}/videos/${newYearVideo.slug}`, url: `${siteUrl}/videos/${newYearVideo.slug}`, name: newYearVideo.title, description: newYearVideo.description }, { "@type": "WebPage", "@id": allAboutDataFeature.url, url: allAboutDataFeature.url, name: allAboutDataFeature.title, description: allAboutDataFeature.description }, { "@type": "WebPage", "@id": mediumFeature.url, url: mediumFeature.url, name: mediumFeature.title, description: mediumFeature.description, about: { "@id": `${siteUrl}/#organization` } }, { "@type": "WebPage", "@id": speakingEvent.url, url: speakingEvent.url, name: speakingEvent.title, description: speakingEvent.description }],
  inLanguage: "en-SG",
  dateModified: "2027-01-01"
};

export default function MediaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mediaSchema) }}
      />

      <section className="page-hero section-shell aligned-section">
        <p className="eyebrow">OMNeXa Pte. Ltd. · Singapore</p>
        <h1>Media &amp; Insights Centre</h1>
        <p>
          Explore the latest media coverage, speaking engagements and official insights from OMNeXa, a Singapore company advancing human-centred AI and technology.
        </p>
      </section>

      <section className="section-shell aligned-section preview-section" id="media-coverage">
        <div className="section-heading">
          <p className="eyebrow">Media coverage and speaking engagements</p>
          <h2>Latest news &amp; events</h2>
          <p>Official announcements, external coverage and appearances featuring Dhiraj Kumar, Founder and CEO of OMNeXa Pte. Ltd., Singapore.</p>
        </div>
        <div className="video-media-grid">
          <article className="video-media-card" id="new-year-2027">
            <a href={`/videos/${newYearVideo.slug}`}>
              <img src={`https://i.ytimg.com/vi/${newYearVideo.youtubeId}/hqdefault.jpg`} alt={newYearVideo.title} loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover",display:"block"}}/>
            </a>
            <div className="video-media-copy">
              <p className="publication-meta">Official message · <time dateTime="2027-01-01">1 January 2027</time></p>
              <h3>You updated your phone. Did you update yourself?</h3>
              <p>Let technology evolve. Let humanity guide it. Our New Year message celebrates the human capabilities, curiosity and conscious judgement that make intelligent technology meaningful.</p>
              <a className="button primary" href={`/videos/${newYearVideo.slug}`}>Watch the New Year film →</a>
            </div>
          </article>
          <article className="video-media-card" id="all-about-data">
            <div style={{background:"#164638",color:"#fff",padding:"2rem",minHeight:140,display:"flex",flexDirection:"column",justifyContent:"center"}}><span style={{fontSize:13,letterSpacing:1}}>EXTERNAL FEATURE · 29 DECEMBER 2026</span><strong style={{fontSize:26}}>AI in Enterprise — Spotlight Stories</strong><span>All About Data</span></div>
            <div className="video-media-copy">
              <p className="publication-meta">External feature · All About Data · <time dateTime="2026-12-29">29 December 2026</time></p>
              <h3>{allAboutDataFeature.title}</h3>
              <p>{speakingEvent.description}</p>
              <a className="button primary" href={allAboutDataFeature.url} target="_blank" rel="noopener noreferrer">Read the All About Data feature →</a>
              <a className="button secondary" href="/media/Dhiraj_note_of_appreciation.pdf" target="_blank" rel="noopener noreferrer">View original appreciation note (PDF) →</a>
              <a href={speakingEvent.url} target="_blank" rel="noopener noreferrer">Workshop details</a>
              <a href={speakingEvent.announcement} target="_blank" rel="noopener noreferrer">View LinkedIn announcement</a>
            </div>
          </article>
          <article className="video-media-card">
            <div style={{background:"#16384a",color:"#fff",padding:"2rem",minHeight:140,display:"flex",flexDirection:"column",justifyContent:"center"}}><span style={{fontSize:13,letterSpacing:1}}>MEDIA FEATURE</span><strong style={{fontSize:26}}>Singapore FinTech Festival 2026</strong><span>Medium</span></div>
            <div className="video-media-copy">
              <p className="publication-meta">External feature · Medium · <time dateTime="2026-12-04">4 December 2026</time></p>
              <h3>{mediumFeature.title}</h3>
              <p>{mediumFeature.description}</p>
              <a href={mediumFeature.url} target="_blank" rel="noopener noreferrer">Read the feature on Medium</a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell aligned-section preview-section">
        <div className="section-heading"><p className="eyebrow">Watch &amp; explore</p><h2>OMNeXa Video Hub</h2><p>Our latest films, Shorts and conversations on human-centred AI, robotics, leadership and wellbeing.</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:"1rem"}}>
          {videos.slice(0,3).map(v=><article className="video-media-card" key={v.slug}><a href={`/videos/${v.slug}`}><img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt={v.title} loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover",display:"block"}}/></a><div className="video-media-copy"><h3><a href={`/videos/${v.slug}`}>{v.title}</a></h3></div></article>)}
        </div><p><a href="/videos">Explore all videos and Shorts →</a></p>
      </section>
      <section className="section-shell aligned-section preview-section">
        <h2>Connect with OMNeXa</h2><p>Follow our official channels for news, videos and announcements.</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {[
            ["LinkedIn","https://sg.linkedin.com/company/https-www.omnexagoc.com","in","#0a66c2"],
            ["YouTube","https://www.youtube.com/@OMNeXa-v1","▶","#cc0000"],
            ["Instagram","https://www.instagram.com/omnexagoc/","◎","#a12c78"],
            ["Facebook","https://www.facebook.com/reel/2334629940690089","f","#1877f2"],
            ["X","https://x.com/OMNeXaGoc","𝕏","#111111"]
          ].map(([name,url,symbol,color])=><a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} style={{display:"inline-flex",alignItems:"center",gap:8,padding:"10px 14px",border:"1px solid #d5ded9",borderRadius:8,textDecoration:"none"}}><span aria-hidden="true" style={{background:color,color:"#fff",width:28,height:28,borderRadius:5,display:"grid",placeItems:"center",fontWeight:700}}>{symbol}</span>{name}</a>)}
        </div>
      </section>

      <section className="band">
        <div className="section-shell aligned-section">
          <div className="section-heading">
            <p className="eyebrow">Corporate identity</p>
            <h2>About OMNeXa</h2>
            <p>Official founder portrait and corporate identity. Media assets are available upon request.</p>
          </div>
          <div className="media-grid">
            {brandAssets.map((asset) => (
              <figure className="media-card" key={asset.src}>
                <div className="media-image-wrap">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    sizes="(max-width: 720px) 100vw, 50vw"

                  />
                </div>
                <figcaption>
                  <strong>{asset.name}</strong>
                  <span>{asset.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell aligned-section preview-section">
        <div className="section-heading">
          <p className="eyebrow">Editorial visuals</p>
          <h2>The Convergence Brief.</h2>
          <p>Each issue has a distinct, indexable editorial image and a dedicated article landing page.</p>
        </div>
        <div className="media-grid editorial-media-grid">
          {canonicalIssues.map((issue) => {
            const imageUrl = `/convergence-brief/${issue.slug}/opengraph-image`;
            return (
              <figure className="media-card" key={issue.slug}>
                <div className="media-image-wrap editorial-image-wrap">
                  <Image
                    src={imageUrl}
                    alt={`${issue.title} — ${issue.issue} of The Convergence Brief by OMNeXa`}
                    width={1200}
                    height={630}
                    sizes="(max-width: 720px) 100vw, 50vw"
                    unoptimized
                  />
                </div>
                <figcaption>
                  <strong>{issue.title}</strong>
                  <span>{issue.issue} · The Convergence Brief · OMNeXa Pte. Ltd.</span>
                  <a href={`/convergence-brief/${issue.slug}`}>Open issue page</a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="band education-media-section">
        <div className="section-shell aligned-section">
          <div className="section-heading education-media-heading">
            <p className="eyebrow">Education and community media</p>
            <h2>Future Plus event highlights.</h2>
            <p>
              Dhiraj Kumar, Founder &amp; CEO of OMNeXa Pte. Ltd., participated in Future Plus Education’s
              outreach in Rourkela and spoke with media about education, career guidance and related social
              challenges. OMNeXa supported the campaign strategy, marketing and digital communications
              surrounding the event.
            </p>
            <p className="education-media-credit">
              Future Plus community moments and event communications — created, marketed and powered by OMNeXa.
            </p>
          </div>

          <div className="video-media-grid">
            {educationVideos.map((video) => (
              <article className="video-media-card" key={video.id}>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                    title={video.title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="video-media-copy">
                  <p className="publication-meta">Independent media coverage</p>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <span>{video.sourceTitle}</span>
                  <a href={video.youtubeUrl} target="_blank" rel="noreferrer">Watch on YouTube</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell split-section aligned-section">
        <div>
          <p className="eyebrow">Media relations</p>
          <h2>Media &amp; brand enquiries</h2>
        </div>
        <div className="copy-stack">
          <p>
            Do not imply an endorsement, partnership or client relationship that OMNeXa has not confirmed.
            Do not alter the founder’s identity or use the assets to represent unrelated companies using a
            similar name.
          </p>
          <p>
            Official brand assets and founder photographs are available upon request for authorised editorial and partnership purposes. For media, event or partnership enquiries, contact OMNeXa before publication if additional
            permissions, formats or context are required.
          </p>
          <a href="/contact">Contact OMNeXa</a>
        </div>
      </section>
    </main>
  );
}

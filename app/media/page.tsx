import type { Metadata } from "next";
import Image from "next/image";
import { canonicalIssues } from "@/lib/publications";

const siteUrl = "https://www.omnexagoc.com";

export const metadata: Metadata = {
  title: "Official Media & Brand Assets",
  description:
    "Official OMNeXa Pte. Ltd. logo, founder photograph, brand assets, publication visuals and media coverage, Singapore FinTech Festival 2026 features and speaking engagements featuring founder Dhiraj Kumar.",
  alternates: { canonical: "/media" },
  openGraph: {
    title: "Official OMNeXa Media & Brand Assets",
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

const speakingEvent = {
  title: "Agentic AI for You #22: Master Your Workflow. Shape Your Horizon",
  url: "https://www.allaboutdata.net/event-details/agentic-ai-for-you-22",
  announcement: "https://www.linkedin.com/feed/update/urn:li:activity:7534236336749215745/",
  description: "Dhiraj Kumar, Founder and CEO of OMNeXa Pte. Ltd., has been invited to speak at the All About Data event on 10 December 2026. Further speaker and session details are expected from the organiser on 7 December 2026."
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
  name: "Official OMNeXa Media & Brand Assets",
  description:
    "Official images, video coverage and identity guidance for OMNeXa Pte. Ltd. and founder Dhiraj Kumar.",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  primaryImageOfPage: { "@id": `${siteUrl}/#primary-image` },
  hasPart: [...imageObjects, { "@type": "WebPage", "@id": mediumFeature.url, url: mediumFeature.url, name: mediumFeature.title, description: mediumFeature.description, about: { "@id": `${siteUrl}/#organization` } }, { "@type": "WebPage", "@id": speakingEvent.url, url: speakingEvent.url, name: speakingEvent.title, description: speakingEvent.description }],
  inLanguage: "en-SG",
  dateModified: "2026-12-05"
};

export default function MediaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mediaSchema) }}
      />

      <section className="page-hero section-shell aligned-section">
        <p className="eyebrow">Official visual source</p>
        <h1>OMNeXa media and brand assets.</h1>
        <p>
          Use these assets when referring to OMNeXa Pte. Ltd. or its founder. The captions below preserve
          the correct company identity, name spelling and relationship between Dhiraj Kumar and OMNeXa. The OMNeXa logo is also the company’s brand mark.
        </p>
      </section>

      <section className="section-shell aligned-section preview-section"><h2>Follow OMNeXa’s official channels</h2><p>Find OMNeXa Pte. Ltd., Singapore, across our official social profiles. For the founder’s professional profile, visit Dhiraj Kumar on LinkedIn.</p><p><a href="https://sg.linkedin.com/company/https-www.omnexagoc.com" target="_blank" rel="noopener noreferrer">OMNeXa Pte. Ltd. on LinkedIn</a> · <a href="https://sg.linkedin.com/in/dhiraj-kumar-a9763616" target="_blank" rel="noopener noreferrer">Dhiraj Kumar on LinkedIn</a> · <a href="https://www.instagram.com/omnexagoc/" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/reel/2334629940690089" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://x.com/OMNeXaGoc" target="_blank" rel="noopener noreferrer">X</a></p><h2>Official OMNeXa videos</h2><p>Watch videos on skills, career opportunities, responsible AI, Human + Machine Sadhana, NeXaVirama and NeXaKriya, with summaries and social publication links.</p><a href="/videos">Explore the OMNeXa video hub</a></section>

      <section className="section-shell aligned-section preview-section" id="media-coverage">
        <div className="section-heading">
          <p className="eyebrow">Media coverage and speaking engagements</p>
          <h2>OMNeXa in the media and at industry events.</h2>
          <p>External coverage and upcoming appearances featuring Dhiraj Kumar, Founder and CEO of OMNeXa Pte. Ltd., Singapore.</p>
        </div>
        <div className="video-media-grid">
          <article className="video-media-card">
            <div className="video-media-copy">
              <p className="publication-meta">External feature · Medium · <time dateTime="2026-12-04">4 December 2026</time></p>
              <h3>{mediumFeature.title}</h3>
              <p>{mediumFeature.description}</p>
              <a href={mediumFeature.url} target="_blank" rel="noopener noreferrer">Read the feature on Medium</a>
            </div>
          </article>
          <article className="video-media-card">
            <div className="video-media-copy">
              <p className="publication-meta">Upcoming speaking engagement · All About Data · <time dateTime="2026-12-10">10 December 2026</time></p>
              <h3>{speakingEvent.title}</h3>
              <p>{speakingEvent.description}</p>
              <a href={speakingEvent.url} target="_blank" rel="noopener noreferrer">Event details and registration</a>
              <a href={speakingEvent.announcement} target="_blank" rel="noopener noreferrer">View LinkedIn announcement</a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell media-guidance aligned-section">
        <div>
          <p className="eyebrow">Accurate naming</p>
          <h2>Keep the entity signals consistent.</h2>
        </div>
        <dl>
          <div><dt>Legal entity</dt><dd>OMNeXa Pte. Ltd.</dd></div>
          <div><dt>Brand</dt><dd>OMNeXa</dd></div>
          <div><dt>Founder</dt><dd>Dhiraj Kumar</dd></div>
          <div><dt>Location</dt><dd>Singapore</dd></div>
          <div><dt>Tagline</dt><dd>Where Consciousness Meets Intelligence</dd></div>
        </dl>
      </section>

      <section className="band">
        <div className="section-shell aligned-section">
          <div className="section-heading">
            <p className="eyebrow">Core assets</p>
            <h2>Founder, logo and brand visuals.</h2>
            <p>Each image is presented beside descriptive, reusable caption text.</p>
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
                  <a href={asset.src} download={asset.downloadName}>Download asset</a>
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
                  <a href={imageUrl} download={`${issue.slug}-the-convergence-brief.png`}>Download editorial image</a>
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
          <p className="eyebrow">Usage note</p>
          <h2>Use the assets accurately and in context.</h2>
        </div>
        <div className="copy-stack">
          <p>
            Do not imply an endorsement, partnership or client relationship that OMNeXa has not confirmed.
            Do not alter the founder’s identity or use the assets to represent unrelated companies using a
            similar name.
          </p>
          <p>
            For media, event or partnership enquiries, contact OMNeXa before publication if additional
            permissions, formats or context are required.
          </p>
          <a href="/contact">Contact OMNeXa</a>
        </div>
      </section>
    </main>
  );
}

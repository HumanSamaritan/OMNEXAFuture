import type { Metadata } from "next";
import { getProductVideo } from "@/lib/videos";
import { notFound } from "next/navigation";
import { getProduct, getProductsByService, getServiceSegment, products } from "@/lib/product-data";
import "./detail-refine.css";
import "./hero-restore.css";

const siteUrl = "https://www.omnexagoc.com";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const service = getServiceSegment(product.serviceSlug);
  const isLive = product.status === "Live";
  return {
    title: `${product.name} | ${isLive ? "Live App" : "Coming Soon"} | OMNeXa`,
    description: `${product.oneLiner} ${isLive ? "Open the live application." : "Coming soon from OMNeXa."}`,
    keywords: [product.name, ...product.alternateNames, ...product.seoTerms],
    alternates: { canonical: `/work/${product.slug}` },
    openGraph: {
      title: `${product.name} by OMNeXa | ${isLive ? "Live App" : "Coming Soon"}`,
      description: product.oneLiner,
      url: `${siteUrl}/work/${product.slug}`,
      type: "website",
      images: [
        {
          url: "/omnexa-driver-home.jpg",
          width: 1254,
          height: 1254,
          alt: `${product.name} by OMNeXa — ${service?.shortTitle ?? "product in development"}`
        }
      ]
    }
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const service = getServiceSegment(product.serviceSlug);
  const video = getProductVideo(product.slug);
  const siblings = getProductsByService(product.serviceSlug).filter((item) => item.slug !== product.slug);
  const isLive = product.status === "Live";

  const faqs = [
    {
      question: `What is ${product.name}?`,
      answer: product.description
    },
    {
      question: `What problem is ${product.name} designed to address?`,
      answer: product.problem
    },
    {
      question: `Why is ${product.name} part of ${service?.title ?? "OMNeXa's services"}?`,
      answer: product.whyHere
    },
    {
      question: `Is ${product.name} available now?`,
      answer: isLive
        ? product.slug === "educareer"
          ? "NeXaCareer is live in production for individual and organisational use. B2C learners can start in the app. B2B organisations can explore the production platform; NeXaCareer itself is not offered as a B2B product pilot. A separate, proposed Physical AI (Robots) learning initiative has its own interest-registration route."
          : `${product.name} is live. Open the official application at ${product.externalUrl}. Some features may continue to evolve.`
        : `${product.name} is coming soon. This page describes its intended direction and planned capabilities; public product access is not available yet.`
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/work/${product.slug}#software`,
        name: product.name,
        alternateName: product.alternateNames,
        url: `${siteUrl}/work/${product.slug}`,
        description: product.description,
        applicationCategory: service?.title,
        operatingSystem: "Web",
        creator: { "@id": `${siteUrl}/#organization` },
        keywords: product.seoTerms.join(", "),
        audience: product.audiences.map((audience) => ({
          "@type": "Audience",
          audienceType: audience
        })),
        featureList: product.capabilities,
        additionalProperty: {
          "@type": "PropertyValue",
          name: "Development status",
          value: product.status === "Live" ? "Live" : "Coming Soon"
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "OMNeXa", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Our Work", item: `${siteUrl}/work` },
          { "@type": "ListItem", position: 3, name: product.name, item: `${siteUrl}/work/${product.slug}` }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer }
        }))
      }
    ]
  };

  return (
    <main className="product-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="section-shell aligned-section product-detail-hero">
        <div className="product-detail-crumbs" aria-label="Breadcrumb">
          <a href="/work">Our Work</a>
          <span>/</span>
          <span>{product.name}</span>
        </div>
        <div className="product-detail-grid">
          <div>
            <p className="eyebrow">{service?.shortTitle}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-lead">{product.oneLiner}</p>
            <div className="product-detail-actions">
              <span className="work-status large">{product.slug === "educareer" ? "Live · B2C / B2B" : isLive ? "Live" : "Coming Soon"}</span>
              {isLive && product.externalUrl ? (
                <a className="button" href={product.externalUrl} target="_blank" rel="noopener noreferrer">Open Live App →</a>
              ) : null}
            </div>
            <p>
              {product.slug === "educareer"
                ? "Live in production for B2C and B2B. The individual and organisational experience is available through the official NeXaCareer platform. NeXaCareer is not being recruited as a B2B product pilot."
                : isLive
                  ? "The app is available now. Features may continue to evolve."
                  : "OMNeXa is currently building and validating this product. This public page explains what it is intended to do; access to the unfinished application is not being provided from the OMNeXa website."}
            </p>
          </div>

          <div className="product-detail-visual" aria-label={`${product.name} concept visual`}>
            <span>{product.visualKicker}</span>
            <strong>{product.visualTitle}</strong>
            <div>
              {product.visualItems.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      {video ? (
        <section id="introduction-video" className="section-shell aligned-section product-introduction-video" aria-labelledby="introduction-video-title" style={{paddingBlock:"3rem",scrollMarginTop:"7rem"}}>
          <p className="eyebrow">Watch the introduction</p>
          <h2 id="introduction-video-title">{video.title}</h2>
          <p>{video.description}</p>
          <div className="video-frame" style={{maxWidth:960,marginTop:"1.5rem",borderRadius:8,overflow:"hidden"}}>
            <iframe loading="lazy" src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?playsinline=1&controls=1&fs=1&rel=0`} title={video.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <p style={{fontSize:".85rem",marginTop:"1rem"}}>Published introduction. Product screens and availability may evolve.</p>
          <p><a href={`/videos/${video.slug}`}>Video details →</a> · <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>
        </section>
      ) : null}

      {product.slug === "human-machine-sadhana" ? <section className="section-shell aligned-section" style={{paddingBottom:"2rem"}}><p className="eyebrow">Dussehra 2026 · HMS launch story</p><h2>Conquer Your Inner Ravan. Awaken the Ram Within.</h2><p>Discover the philosophy behind HMS through the Ramayana, human agency and responsible AI.</p><a className="button secondary" href="/insights/dussehra-human-machine-sadhana">Read the story and watch the film →</a></section> : null}
      <section className="section-shell aligned-section product-detail-story">
        <article>
          <p className="eyebrow">Why it exists</p>
          <h2>The problem</h2>
          <p>{product.problem}</p>
        </article>
        <article>
          <p className="eyebrow">{product.slug === "educareer" ? "How it connects" : "What we are building"}</p>
          <h2>{product.slug === "educareer" ? "From learning to opportunity." : "The direction"}</h2>
          <p>{product.description}</p>
        </article>
      </section>

      <section className="band product-capability-band">
        <div className="section-shell aligned-section">
          <div className="section-heading compact-heading">
            <p className="eyebrow">{product.slug === "educareer" ? "Explore the live platform" : "Planned capability direction"}</p>
            <h2>{product.slug === "educareer" ? "One connected education and career journey." : "What the product is being designed to support."}</h2>
            <p>{product.slug === "educareer" ? "Explore the live NeXaCareer experience for individuals and organisations. Capabilities and partner services continue to evolve." : "These are development intentions, not claims of completed or validated outcomes."}</p>
          </div>
          <div className="product-capability-grid">
            {product.capabilities.map((capability, index) => (
              <article key={capability}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{capability}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {product.slug === "educareer" ? (
        <section className="section-shell aligned-section" aria-labelledby="nexacareer-feature-pilot" style={{ paddingBlock: "2rem 3rem" }}>
          <article className="work-card" style={{ padding: "clamp(1.25rem, 3vw, 2rem)" }}>
            <p className="eyebrow">A focused learning initiative</p>
            <h2 id="nexacareer-feature-pilot">Physical AI (Robots): Humanity at the Centre</h2>
            <p>A proposed, student-focused robotics and human-centred AI learning programme connected to NeXaCareer. This is a specific programme interest opportunity, not a pilot of the live NeXaCareer B2B product. Dates and venues remain subject to confirmation.</p>
            <div className="hero-actions">
              <a className="button primary" href="/india/odisha/robotics">Explore the proposed initiative →</a>
              <a className="button secondary" href="https://omnexa-career.omnexagoc.com/physical-ai-robots" target="_blank" rel="noopener noreferrer">Register programme interest ↗</a>
            </div>
          </article>
        </section>
      ) : null}

      <section className="section-shell aligned-section product-service-fit">
        <div>
          <p className="eyebrow">Why this service category</p>
          <h2>{service?.title}</h2>
          <p>{product.whyHere}</p>
          <a href={service?.href ?? "/services"}>See this OMNeXa service segment →</a>
        </div>
        <aside>
          <p className="eyebrow">Designed for</p>
          <div className="audience-chip-list">
            {product.audiences.map((audience) => <span key={audience}>{audience}</span>)}
          </div>
        </aside>
      </section>

      {["nexasetu","nexalead"].includes(product.slug) ? <section className="section-shell aligned-section"><p className="eyebrow">Human-centred intelligence · Human + Agent Collaboration</p><h2>Two complementary initiatives, one human-defined approach.</h2><p>Explore how OMNeXa connects human capability and governed AI-agent delivery.</p><div className="hero-actions"><a className="button secondary" href={product.slug === "nexasetu" ? "/work/nexalead" : "/work/nexasetu"}>Explore {product.slug === "nexasetu" ? "NeXaLead" : "NeXaSetu"} →</a><a className="button secondary" href="/advisory#ai-governance">Enterprise AI governance →</a><a className="button secondary" href="/contact">Register interest →</a></div></section> : null}
      {siblings.length > 0 ? (
        <section className="section-shell aligned-section sibling-products">
          <div className="section-heading compact-heading">
            <p className="eyebrow">Related OMNeXa work</p>
            <h2>Other coming-soon products in {service?.shortTitle}.</h2>
          </div>
          <div className="sibling-product-grid">
            {siblings.map((item) => (
              <a href={`/work/${item.slug}`} key={item.slug}>
                <span>{item.visualKicker}</span>
                <strong>{item.name}</strong>
                <p>{item.oneLiner}</p>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section-shell aligned-section product-faq-section">
        <div className="section-heading compact-heading">
          <p className="eyebrow">Answer engine context</p>
          <h2>Questions about {product.name}.</h2>
        </div>
        <div className="faq-grid">
          {faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

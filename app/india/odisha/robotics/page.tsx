import type { Metadata } from "next";
import styles from "../../../robotics-editorial.module.css";

const base = "https://www.omnexagoc.com";
const registration = "/contact";

export const metadata: Metadata = {
  title: "Robotics & Physical AI in Odisha | Rourkela and Bhubaneswar",
  description: "Explore OMNeXa's proposed student robotics and human-centred Physical AI initiative in Rourkela and Bhubaneswar, Odisha. Learn about the programme and register interest for verified details.",
  alternates: { canonical: "/india/odisha/robotics" },
  openGraph: {
    title: "Odisha Robotics & Physical AI | OMNeXa",
    description: "An OMNeXa student-focused robotics and responsible AI learning initiative for Rourkela and Bhubaneswar. Explore the programme and register interest.",
    url: `${base}/india/odisha/robotics`,
    type: "website",
    images: [{ url: "/omnexa-logo.png", alt: "OMNeXa official logo — Where Consciousness Meets Intelligence" }]
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${base}/india/odisha/robotics#webpage`,
  url: `${base}/india/odisha/robotics`,
  name: "Robotics and Physical AI learning in Odisha | OMNeXa",
  description: "Student-focused robotics and human-centred AI initiative for Rourkela and Bhubaneswar.",
  inLanguage: "en-IN",
  isPartOf: { "@id": `${base}/#website` },
  about: { "@id": `${base}/#organization` },
  spatialCoverage: [
    { "@type": "Place", name: "Rourkela, Odisha, India" },
    { "@type": "Place", name: "Bhubaneswar, Odisha, India" }
  ]
};

export default function OdishaRoboticsPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className={`section-shell aligned-section ${styles.hero}`}>
        <p className="eyebrow">Partner-led robotics learning</p>
        <h1>Explore robotics and Physical AI in Odisha.</h1>
        <p className={styles.intro}>
          OMNeXa is developing a student-focused introduction to robotics and human-centred AI for
          students in Grades 6–12 and institutions in Rourkela and Bhubaneswar. Discover the initiative.
          Parents or guardians can contact OMNeXa to express interest and receive verified programme details.
        </p>
        <div className="hero-actions">
          <a className="button primary" href={registration}>Enquire about the programme</a>
          <a className="button secondary" href="/contact">Enquire as a school or institution</a>
        </div>
        <p className={styles.notice}>Event dates, venues and participation arrangements are subject to confirmation. Parents or guardians may express interest through our contact page. It does not confirm a seat or scheduled event.</p>
      </section>
      <section className={`section-shell aligned-section ${styles.section}`}>
        <div className={`section-heading ${styles.heading}`}>
          <p className="eyebrow">Local learning conversations</p>
          <h2>Rourkela and Bhubaneswar</h2>
          <p>These two Odisha cities are the initial focus of OMNeXa's proposed student robotics outreach.</p>
        </div>
        <div className={`pillar-grid ${styles.twoColumns}`}>
          <article className="pillar-card">
            <h3>Robotics learning in Rourkela</h3>
            <p>For students, parents and schools exploring how physical systems, sensors and intelligent technology connect with responsible human decisions.</p>
          </article>
          <article className="pillar-card">
            <h3>Robotics learning in Bhubaneswar</h3>
            <p>For education communities interested in future skills, robotics awareness and practical conversations about human-centred AI.</p>
          </article>
        </div>
      </section>
      <section className={`section-shell aligned-section ${styles.section}`}>
        <div className={styles.inset}>
          <div className={`section-heading ${styles.heading}`}>
            <p className="eyebrow">Why Physical AI?</p>
            <h2>Build understanding, not just excitement.</h2>
          </div>
          <div className="copy-stack">
            <p>Physical AI connects computation with real-world sensing and action. Responsible robotics also asks who decides what a machine may do, how safety is managed and how people remain accountable.</p>
            <p>OMNeXa's education outreach is guided by its <a href="/robotics-with-human-values">Robotics with Human Values</a> principle. Programme activities and delivery details will be confirmed through OMNeXa’s official contact channel.</p>
          </div>
        </div>
      </section>
      <section className={`section-shell aligned-section ${styles.section}`}>
        <div className={`section-heading ${styles.heading}`}>
          <p className="eyebrow">Official roadshow introduction</p>
          <h2>This winter, meet new friends — and robots.</h2>
          <p>Watch OMNeXa's official short video about the proposed Physical AI and Robotics Roadshow. Students in Grades 6–12 can explore robotics, creativity and human + AI collaboration. Dates and venues have not been confirmed.</p>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="https://www.instagram.com/reel/Dfg2dQxJ0Fy/" target="_blank" rel="noopener noreferrer">Watch the Instagram video</a>
          <a className="button secondary" href="https://www.facebook.com/reel/1177825658137562/" target="_blank" rel="noopener noreferrer">Watch on OMNeXa Facebook</a>
        </div>
      </section>
      <section className={`section-shell aligned-section ${styles.section}`}>
        <div className={`section-heading ${styles.heading}`}>
          <p className="eyebrow">For students, parents and institutions</p>
          <h2>Stay informed about the Odisha initiative.</h2>
          <p>Contact OMNeXa to enquire about programme availability and official updates. Schools and potential partners can contact OMNeXa directly.</p>
        </div>
        <div className="hero-actions">
          <a className="button primary" href={registration}>Contact us about Physical AI (Robots)</a>
          <a className="button secondary" href="/work">Explore Our Work</a>
        </div>
      </section>
    </main>
  );
}

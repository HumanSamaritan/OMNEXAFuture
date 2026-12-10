"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./SiteShell.module.css";
import WhatsAppLead from "./WhatsAppLead";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) { setOpenGroup(null); setMenuOpen(false); } };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpenGroup(null); setMenuOpen(false); } };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); };
  }, []);
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches === false ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".consulting-site main :is(.service-card,.pillar-card,.principle-card,.work-card,.work-segment-card,.knowledge-link-card,.publication-card,.media-card,.video-media-card,.service-row,.tilt-card,.consultancy-advantage-grid>article,.about-focus-grid>article,.home-focus-grid>article,.service-lead-grid>article,.track-record-grid>article,.education-grid>article,.entity-facts-grid>article,.education-focus-grid>article,.testimonial-grid>figure,.recommendation-grid>article,.format-grid>article,.product-detail-story>article,.product-capability-grid>article,.sibling-product-grid>a,.faq-grid>article,.editorial-faq>article,.faq-list>article,.agent-build-step,.corporate-card,.proof-grid>li,.timeline>div)";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;
    let frame = 0;
    const clear = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!current) return;
      delete current.dataset.pointerActive;
      for (const key of ["--tilt-x","--tilt-y","--pointer-x","--pointer-y"]) current.style.removeProperty(key);
      current = null;
    };
    const move = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) { clear(); return; }
      const card = event.target.closest<HTMLElement>(selector);
      if (!card || card.closest("form") || card.matches(".contact-form")) { clear(); return; }
      if (current !== card) { clear(); current = card; }
      if (frame) cancelAnimationFrame(frame);
      const px=event.clientX, py=event.clientY;
      frame=requestAnimationFrame(() => {
        if (current !== card || !card.isConnected) { clear(); return; }
        const rect=card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x=Math.max(0,Math.min(1,(px-rect.left)/rect.width));
        const y=Math.max(0,Math.min(1,(py-rect.top)/rect.height));
        card.dataset.pointerActive="true";
        card.style.setProperty("--pointer-x", `${(x*100).toFixed(1)}%`);
        card.style.setProperty("--pointer-y", `${(y*100).toFixed(1)}%`);
        card.style.setProperty("--tilt-x", `${((x-.5)*12).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${((y-.5)*10).toFixed(2)}deg`);
        frame=0;
      });
    };
    const leave=(event:PointerEvent)=>{
      if (current && (!(event.relatedTarget instanceof Node) || !current.contains(event.relatedTarget))) clear();
    };
    document.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("pointerout",leave,{passive:true});
    window.addEventListener("blur",clear);
    window.addEventListener("scroll",clear,{passive:true});
    reduced.addEventListener("change",clear);
    return ()=>{
      clear();
      document.removeEventListener("pointermove",move);
      document.removeEventListener("pointerout",leave);
      window.removeEventListener("blur",clear);
      window.removeEventListener("scroll",clear);
      reduced.removeEventListener("change",clear);
    };
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) ? "page" as const : undefined;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const knowledgeActive = ["/knowledge", "/convergence-brief", "/videos", "/ai-readiness"].some((href) => pathname === href || pathname.startsWith(`${href}/`));
  const aboutActive = ["/about", "/dhiraj-kumar", "/media", "/india", "/ecosystem-collaboration", "/privacy"].some((href) => pathname === href || pathname.startsWith(`${href}/`));

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="consulting-site">
      <header ref={headerRef} className={`site-header ${styles.header}`}>
        <a className="brand" href="/" aria-label="OMNeXa home">
          <span className="brand-logo-wrap">
            <Image
              src="/omnexa-logo.png"
              alt="OMNeXa"
              width={80}
              height={46}
              className="brand-logo"
              priority
            />
          </span>
          <span className="brand-text">
            <strong>OMNeXa™</strong>
            <small>Where Consciousness Meets Intelligence</small>
          </span>
        </a>

        <button className={styles.menuButton} type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close menu ×" : "Menu ☰"}</button>
        <nav id="site-navigation" aria-label="Main navigation" className={`${styles.navigation} ${menuOpen ? styles.open : ""}`} onClick={(event) => { if ((event.target as HTMLElement).closest("a")) { setMenuOpen(false); setOpenGroup(null); } }}>
          <a href="/" aria-current={active("/")}>Home</a>
          <details className={`${styles.group} ${openGroup === "advisory" ? styles.groupOpen : ""} ${active("/advisory") ? styles.groupActive : ""}`} open={openGroup === "advisory"}>
            <summary aria-expanded={openGroup === "advisory"} onClick={(event) => { event.preventDefault(); setOpenGroup(openGroup === "advisory" ? null : "advisory"); }} aria-current={active("/advisory")}>Enterprise Advisory</summary>
            <div className={styles.megaPanel} aria-label="Enterprise Advisory">
              <div className={styles.megaIntro}><span className={styles.megaEyebrow}>Enterprise advisory</span><h2>Specialist advisory for regulated enterprises.</h2><p>Banking, fintech and responsible AI expertise connecting business, risk, compliance and technology.</p><a className={styles.megaExplore} href="/advisory">Explore enterprise advisory <span aria-hidden="true">→</span></a></div>
              <div className={styles.megaLinks}>
                <a href="/advisory/aml-kyc" aria-current={active("/advisory/aml-kyc")}><span className={styles.megaIndex}>01</span><span><strong>AML/KYC &amp; sanctions</strong><small>Financial crime, due diligence, screening and remediation</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/advisory/ai-governance" aria-current={active("/advisory/ai-governance")}><span className={styles.megaIndex}>02</span><span><strong>AI &amp; agentic governance</strong><small>Human authority, AI assurance and accountable automation</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/advisory/risk-controls" aria-current={active("/advisory/risk-controls")}><span className={styles.megaIndex}>03</span><span><strong>Banking risk &amp; controls</strong><small>First-line controls, risk assessment and regulatory readiness</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/advisory/transformation" aria-current={active("/advisory/transformation")}><span className={styles.megaIndex}>04</span><span><strong>Banking transformation</strong><small>Technology, operations and operating-model change</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/consultancy" aria-current={active("/consultancy")}><span className={styles.megaIndex}>05</span><span><strong>Advisory engagements</strong><small>Focused consultancy and discovery conversations</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/ovia" aria-current={active("/ovia")}><span className={styles.megaIndex}>06</span><span><strong>Our governance framework</strong><small>Evidence, oversight and assurance through OVIA</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
              </div>
            </div>
          </details>
          <details className={`${styles.group} ${openGroup === "services" ? styles.groupOpen : ""} ${active("/services") ? styles.groupActive : ""}`} open={openGroup === "services"}>
            <summary aria-expanded={openGroup === "services"} onClick={(event) => { event.preventDefault(); setOpenGroup(openGroup === "services" ? null : "services"); }} aria-current={active("/services")}>Services</summary>
            <div className={styles.megaPanel} aria-label="Services">
              <div className={styles.megaIntro}><span className={styles.megaEyebrow}>OMNeXa services</span><h2>Transformation across people, business and technology.</h2><p>Explore our five complementary service pillars, each focused on practical outcomes and responsible transformation.</p><a className={styles.megaExplore} href="/services">Explore all services <span aria-hidden="true">→</span></a></div>
              <div className={styles.megaLinks}>
                <a href="/services/career-education-purpose-led-growth" aria-current={active("/services/career-education-purpose-led-growth")}><span className={styles.megaIndex}>01</span><span><strong>Career, education &amp; skills</strong><small>Learning pathways, employability and human capability</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/services/banking-transformation-risk-control" aria-current={active("/services/banking-transformation-risk-control")}><span className={styles.megaIndex}>02</span><span><strong>Banking transformation &amp; risk</strong><small>Financial crime, payments, onboarding and controls</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/services/ai-technology-responsible-innovation" aria-current={active("/services/ai-technology-responsible-innovation")}><span className={styles.megaIndex}>03</span><span><strong>AI &amp; responsible innovation</strong><small>AI strategy, human-centred technology and robotics</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/services/sustainability-esg-corporate-alignment" aria-current={active("/services/sustainability-esg-corporate-alignment")}><span className={styles.megaIndex}>04</span><span><strong>Sustainability &amp; ESG</strong><small>Organisational alignment and measurable participation</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/services/well-being-conscious-leadership" aria-current={active("/services/well-being-conscious-leadership")}><span className={styles.megaIndex}>05</span><span><strong>Wellbeing &amp; conscious leadership</strong><small>Resilience, reflection and sustainable human performance</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work#human-agent-collaboration" aria-current={active("/work#human-agent-collaboration")}><span className={styles.megaIndex}>06</span><span><strong>Human + Agent Collaboration</strong><small>Explore NeXaSetu and NeXaLead, both coming soon</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
              </div>
            </div>
          </details>
          <details className={`${styles.group} ${openGroup === "work" ? styles.groupOpen : ""} ${active("/work") ? styles.groupActive : ""}`} open={openGroup === "work"}>
            <summary aria-expanded={openGroup === "work"} onClick={(event) => { event.preventDefault(); setOpenGroup(openGroup === "work" ? null : "work"); }} aria-current={active("/work")}>Our Work</summary>
            <div className={styles.megaPanel} aria-label="Our Work">
              <div className={styles.megaIntro}><span className={styles.megaEyebrow}>Products &amp; initiatives</span><h2>Human purpose, made practical.</h2><p>Explore our live products and developing initiatives across human capability, responsible technology and wellbeing.</p><a className={styles.megaExplore} href="/work">Explore our complete portfolio <span aria-hidden="true">→</span></a></div>
              <div className={styles.megaLinks}>
                <a href="/work/nexasetu" aria-current={active("/work/nexasetu")}><span className={styles.megaIndex}>01</span><span><strong>NeXaSetu</strong><small>Human-led scenario design and agent assurance · Coming Soon</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work/nexalead" aria-current={active("/work/nexalead")}><span className={styles.megaIndex}>02</span><span><strong>NeXaLead</strong><small>Human + Agent Academy · Coming Soon</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work/educareer" aria-current={active("/work/educareer")}><span className={styles.megaIndex}>03</span><span><strong>NeXaCareer</strong><small>Education, skills and opportunities</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work/human-machine-sadhana" aria-current={active("/work/human-machine-sadhana")}><span className={styles.megaIndex}>04</span><span><strong>Human Machine Sadhana</strong><small>Human-centred wellbeing</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work/nexakriya" aria-current={active("/work/nexakriya")}><span className={styles.megaIndex}>05</span><span><strong>NeXaKriya</strong><small>Intentional action and follow-through</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/work/nexavirama" aria-current={active("/work/nexavirama")}><span className={styles.megaIndex}>06</span><span><strong>NeXaVirama</strong><small>Pause, reset and reflection</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
              </div>
            </div>
          </details>
          <details className={`${styles.group} ${openGroup === "knowledge" ? styles.groupOpen : ""} ${knowledgeActive ? styles.groupActive : ""}`} open={openGroup === "knowledge"}>
            <summary aria-expanded={openGroup === "knowledge"} onClick={(event) => { event.preventDefault(); setOpenGroup(openGroup === "knowledge" ? null : "knowledge"); }} aria-current={knowledgeActive ? "page" : undefined}>Knowledge</summary>
            <div className={styles.megaPanel} aria-label="Knowledge and insights">
              <div className={styles.megaIntro}><span className={styles.megaEyebrow}>Knowledge & insights</span><h2>Ideas for the decisions ahead.</h2><p>Explore OMNeXa’s company guide, leadership perspectives, videos and AI readiness resources. Each offers a practical lens on responsible adoption, human capability and governance.</p><a className={styles.megaExplore} href="/knowledge">Explore the knowledge guide <span aria-hidden="true">→</span></a></div>
              <div className={styles.megaLinks}>
                <a href="/knowledge" aria-current={active("/knowledge")}><span className={styles.megaIndex}>01</span><span><strong>Knowledge guide</strong><small>Company identity, services, products and practical answers</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/convergence-brief" aria-current={active("/convergence-brief")}><span className={styles.megaIndex}>02</span><span><strong>The Convergence Brief</strong><small>A leadership series on human agency, work and agentic AI</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/videos" aria-current={active("/videos")}><span className={styles.megaIndex}>03</span><span><strong>Videos</strong><small>Product introductions, learning initiatives and OMNeXa perspectives</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/ai-readiness" aria-current={active("/ai-readiness")}><span className={styles.megaIndex}>04</span><span><strong>AI readiness</strong><small>A practical starting point for AI opportunity, readiness and oversight</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
              </div>
            </div>
          </details>
          <details className={`${styles.group} ${openGroup === "about" ? styles.groupOpen : ""} ${aboutActive ? styles.groupActive : ""}`} open={openGroup === "about"}>
            <summary aria-expanded={openGroup === "about"} onClick={(event) => { event.preventDefault(); setOpenGroup(openGroup === "about" ? null : "about"); }} aria-current={aboutActive ? "page" : undefined}>About</summary>
            <div className={styles.megaPanel} aria-label="About OMNeXa">
              <div className={styles.megaIntro}><span className={styles.megaEyebrow}>About OMNeXa</span><h2>Human purpose. Practical transformation.</h2><p>Understand OMNeXa’s purpose, Singapore identity and human-defined approach to transformation. Explore the people and partnerships shaping our work across technology, business and human capability.</p><a className={styles.megaExplore} href="/about">Discover OMNeXa <span aria-hidden="true">→</span></a></div>
              <div className={`${styles.megaLinks} ${styles.megaLinksThree}`}>
                <a href="/about" aria-current={active("/about")}><span className={styles.megaIndex}>01</span><span><strong>About OMNeXa</strong><small>Our purpose, company identity and way of working</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/dhiraj-kumar" aria-current={active("/dhiraj-kumar")}><span className={styles.megaIndex}>02</span><span><strong>Founder</strong><small>Experience across banking, risk and transformation</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/media" aria-current={active("/media")}><span className={styles.megaIndex}>03</span><span><strong>Media & brand assets</strong><small>Approved identity materials and resources for media and partners</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/india" aria-current={active("/india")}><span className={styles.megaIndex}>04</span><span><strong>OMNeXa in India</strong><small>India-focused services, education and robotics initiatives</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/ecosystem-collaboration" aria-current={active("/ecosystem-collaboration")}><span className={styles.megaIndex}>05</span><span><strong>Ecosystem collaboration</strong><small>Partnerships connecting educators, employers and innovation</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
                <a href="/privacy" aria-current={active("/privacy")}><span className={styles.megaIndex}>06</span><span><strong>Privacy</strong><small>Our privacy approach and information practices</small></span><span className={styles.megaArrow} aria-hidden="true">→</span></a>
              </div>
            </div>
          </details>
          <a href="/contact" aria-current={active("/contact")}>Contact</a>
          <a href="/consultancy" className={styles.consultancy} aria-current={active("/consultancy")}>Discuss your needs →</a>
        </nav>
      </header>

      {openGroup && !menuOpen && <button className={styles.menuBackdrop} type="button" aria-label="Close navigation menu" onClick={() => setOpenGroup(null)} />}

      {children}
      <WhatsAppLead />

      <footer className={`site-footer ${styles.footer}`}>
        <div className={styles.footerGrid}>
          <div className={styles.footerIdentity}><strong>OMNeXa Pte. Ltd.</strong><p>Where Consciousness Meets Intelligence.</p><p>Singapore · Human-centred transformation</p><div className={styles.socialLinks} aria-label="Follow OMNeXa"><h2>Follow OMNeXa</h2><a href="https://sg.linkedin.com/company/https-www.omnexagoc.com" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">→</span></a><a href="https://www.instagram.com/omnexagoc/" target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">→</span></a><a href="https://www.facebook.com/reel/2334629940690089" target="_blank" rel="noopener noreferrer">Facebook <span aria-hidden="true">→</span></a><a href="https://x.com/OMNeXaGoc" target="_blank" rel="noopener noreferrer">X · @OMNeXaGoc <span aria-hidden="true">→</span></a></div></div>
          <div><h2>Work with us</h2><a href="/advisory">Enterprise Advisory</a><a href="/services">Services</a><a href="/consultancy">Consultancy & discovery calls</a><a href="/work">Products & initiatives</a><a href="/india">OMNeXa in India</a><a href="/ecosystem-collaboration">Ecosystem collaboration</a><a href="https://omnexa-career.omnexagoc.com/partners" target="_blank" rel="noopener noreferrer">Partner portal</a><a href="/india/odisha/robotics">Odisha robotics learning programme</a><a href="/contact">Contact OMNeXa</a></div>
          <div><h2>Explore</h2><a href="/knowledge">Knowledge</a><a href="/convergence-brief">The Convergence Brief</a><a href="/videos">Videos</a><a href="/ai-readiness">AI Readiness</a></div>
          <div><h2>Company</h2><a href="/about">About OMNeXa</a><a href="/dhiraj-kumar">Founder</a><a href="/media">Media & brand assets</a><a href="/privacy">Privacy</a></div>
        </div>
        <p className={styles.copyright}>&copy; {new Date().getFullYear()} OMNeXa Pte. Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}

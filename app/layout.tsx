import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteShell from "@/components/SiteShell";
import "./globals.css";
import "./professional.css";
import "./refinement.css";
import "./work.css";
import "./mobile-safety.css";
import "./consulting.css";
import "./editorial-polish.css";

const siteUrl = "https://www.omnexagoc.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI, Banking Risk & Transformation Consulting Singapore | OMNeXa",
    template: "%s | OMNeXa Pte. Ltd."
  },
  description:
    "Official website of OMNeXa Pte. Ltd., Singapore, founded by Dhiraj Kumar. OMNeXa connects responsible AI, technology and banking transformation, risk and governance, education, sustainability and human capability.",
  keywords: [
    "OMNeXa",
    "OMNeXa Pte. Ltd.",
    "OMNeXa Singapore",
    "Dhiraj Kumar Singapore",
    "OMNeXa robotics",
    "OMNeXa human-centred AI",
    "OMNeXa responsible AI",
    "human-centric artificial intelligence",
    "agentic AI",
    "responsible AI",
    "AI testing",
    "AI assurance",
    "quality engineering",
    "defect prevention",
    "requirement traceability",
    "human-agent traceability",
    "AI governance",
    "human-machine collaboration",
    "HumanMachineSadhana",
    "NeXaKriya",
    "NeXaVirama",
    "OMNeXa EduCareer"
  ],
  applicationName: "OMNeXa Pte. Ltd.",
  creator: "OMNeXa Pte. Ltd.",
  publisher: "OMNeXa Pte. Ltd.",
  openGraph: {
    title: "OMNeXa Pte. Ltd. | Where Consciousness Meets Intelligence",
    description:
      "Human-defined and agentic AI, AI testing and assurance, quality engineering, risk and governance, education, sustainability and conscious transformation.",
    siteName: "OMNeXa Pte. Ltd.",
    type: "website",
    locale: "en_SG",
    images: [
      {
        url: "/omnexa-driver-home.jpg",
        width: 1254,
        height: 1254,
        alt: "OMNeXa visual representing human capability, artificial intelligence and robotics guided by human values"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "OMNeXa Pte. Ltd. | Where Consciousness Meets Intelligence",
    description:
      "Human-defined and agentic AI, AI testing and assurance, quality engineering, risk and governance, education and conscious transformation.",
    images: ["/omnexa-driver-home.jpg"]
  },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "OMNeXa Pte. Ltd.",
      legalName: "OMNeXa Pte. Ltd.",
      alternateName: ["OMNeXa", "OMNeXa Pte Ltd"],
      disambiguatingDescription:
        "OMNeXa Pte. Ltd. is the Singapore-registered transformation and innovation company founded by Dhiraj Kumar and represented by omnexagoc.com.",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/omnexa-logo.png`,
        contentUrl: `${siteUrl}/omnexa-logo.png`,
        width: 1522,
        height: 852,
        caption: "OMNeXa Pte. Ltd. — Where Consciousness Meets Intelligence"
      },
      image: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#primary-image`,
        url: `${siteUrl}/omnexa-driver-home.jpg`,
        contentUrl: `${siteUrl}/omnexa-driver-home.jpg`,
        width: 1254,
        height: 1254,
        caption:
          "OMNeXa visual representing human capability, artificial intelligence and robotics guided by human values"
      },
      brand: { "@id": `${siteUrl}/#brand` },
      founder: { "@id": `${siteUrl}/dhiraj-kumar#person` },
      foundingDate: "2026-06-22",
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Singapore UEN",
        value: "202628055R"
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Singapore",
        addressCountry: "SG"
      },
      slogan: "Where Consciousness Meets Intelligence",
      description:
        "Singapore-based transformation and innovation ecosystem focused on responsible and agentic AI, AI testing and assurance, quality engineering, defect prevention, human-defined automation, risk and governance, education, sustainability and well-being.",
      email: "dhiraj.kumar@omnexagoc.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "business enquiries",
        email: "dhiraj.kumar@omnexagoc.com",
        availableLanguage: ["English"]
      },
      knowsAbout: [
        "Responsible AI",
        "Agentic AI",
        "AI testing",
        "Testing AI agents",
        "AI assurance",
        "Quality Engineering",
        "Defect prevention",
        "Requirement traceability",
        "Human-agent traceability",
        "Agent-to-agent hand-offs",
        "AI quality and controls",
        "Human-in-the-Loop AI",
        "Humans Defining the Loop",
        "Robotics with Human Values",
        "Human-centred artificial intelligence",
        "Human-centric artificial intelligence",
        "Responsible AI consulting in Singapore",
        "Robotics education and Physical AI",
        "OMNeXa in India",
        "AI governance",
        "Risk and controls",
        "AML/KYC and sanctions",
        "Education and employability",
        "Sustainability and ESG",
        "Human-machine collaboration",
        "HumanMachineSadhana",
        "Human Machine Sadhana",
        "NeXaKriya",
        "NeXaVirama",
        "OMNeXa EduCareer",
        "Sahaay-Setu",
        "SwayamITR",
        "Lotus Karmic Balance"
      ],
      sameAs: [
        "https://sg.linkedin.com/company/https-www.omnexagoc.com",
        "https://www.youtube.com/@OMNeXa-v1",
        "https://www.instagram.com/omnexagoc/",
        "https://www.facebook.com/reel/2334629940690089",
        "https://x.com/OMNeXaGoc"
      ],
      hasOfferCatalog: { "@id": `${siteUrl}/consultancy#catalog` },
      areaServed: "Global"
    },
    {
      "@type": "Brand",
      "@id": `${siteUrl}/#brand`,
      name: "OMNeXa",
      url: siteUrl,
      logo: `${siteUrl}/omnexa-logo.png`,
      slogan: "Where Consciousness Meets Intelligence",
      description:
        "OMNeXa is the brand of OMNeXa Pte. Ltd., a Singapore-based transformation and innovation ecosystem."
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "OMNeXa",
      alternateName: "OMNeXa Pte. Ltd.",
      description:
        "Official website of OMNeXa Pte. Ltd., Singapore — Where Consciousness Meets Intelligence.",
      inLanguage: "en-SG",
      publisher: { "@id": `${siteUrl}/#organization` },
      about: { "@id": `${siteUrl}/#organization` }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityGraph) }}
        />
        <SiteShell>{children}</SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

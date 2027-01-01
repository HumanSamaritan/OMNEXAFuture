import { specialist } from "@/lib/specialist";
import type { MetadataRoute } from "next";
import { canonicalIssues } from "@/lib/publications";
import { products, serviceSegments } from "@/lib/product-data";

import { videos } from "@/lib/videos";

const siteUrl = "https://www.omnexagoc.com";

// Next 15 serializes video fields directly into XML; escape text before serialization.
const xmlText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function sitemap(): MetadataRoute.Sitemap {
  const additions = ["/knowledge/regulatory", ...specialist.map(item=>"/advisory/"+item.slug)];
  const pages = [
    ...additions.map(path=>({path,priority:0.85,changeFrequency:"monthly" as const,images:[]})),
    {
      path: "",
      priority: 1.0,
      changeFrequency: "weekly" as const,
      images: [`${siteUrl}/omnexa-driver-home.jpg`, `${siteUrl}/omnexa-logo.png`]
    },
    {
      path: "/knowledge",
      priority: 1.0,
      changeFrequency: "weekly" as const,
      images: [`${siteUrl}/omnexa-driver-home.jpg`]
    },
    { path: "/ovia", priority: 0.95, changeFrequency: "monthly" as const, images: [] },
    {
      path: "/about",
      priority: 0.95,
      changeFrequency: "monthly" as const,
      images: [`${siteUrl}/omnexa-driver-home.jpg`, `${siteUrl}/omnexa-logo.png`]
    },
    {
      path: "/dhiraj-kumar",
      priority: 0.95,
      changeFrequency: "monthly" as const,
      images: [`${siteUrl}/dhiraj-founder.png`]
    },
    {
      path: "/media",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      images: [
        `${siteUrl}/dhiraj-founder.png`,
        `${siteUrl}/omnexa-logo.png`,
        `${siteUrl}/omnexa-driver-home.jpg`,
        ...canonicalIssues.map(
          (issue) => `${siteUrl}/convergence-brief/${issue.slug}/opengraph-image`
        )
      ]
    },
    { path: "/ai-readiness", priority: 0.9, changeFrequency: "monthly" as const, images: [] },
    { path: "/humans-defining-the-loop", priority: 0.9, changeFrequency: "monthly" as const, images: [] },
    { path: "/robotics-with-human-values", priority: 0.9, changeFrequency: "monthly" as const, images: [] },
    { path: "/india", priority: 0.9, changeFrequency: "weekly" as const, images: [`${siteUrl}/omnexa-logo.png`] },
    { path: "/india/odisha/robotics", priority: 0.95, changeFrequency: "weekly" as const, images: [`${siteUrl}/omnexa-logo.png`] },
    { path: "/convergence-brief", priority: 0.95, changeFrequency: "weekly" as const, images: [] },
    ...["aml-kyc","ai-governance","risk-controls","transformation"].map(slug=>({path:`/advisory/${slug}`,priority:0.9,changeFrequency:"monthly" as const,images:[]})),
    { path: "/advisory", priority: 0.95, changeFrequency: "monthly" as const, images: [`${siteUrl}/dhiraj-founder.png`] },
    { path: "/consultancy", priority: 0.9, changeFrequency: "monthly" as const, images: [`${siteUrl}/dhiraj-founder.png`] },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const, images: [] },
    { path: "/ecosystem-collaboration", priority: 0.9, changeFrequency: "monthly" as const, images: [] },
    { path: "/work", priority: 0.95, changeFrequency: "weekly" as const, images: [`${siteUrl}/omnexa-driver-home.jpg`] },
    { path: "/insights/dussehra-human-machine-sadhana", priority: 0.95, changeFrequency: "monthly" as const, images: [`${siteUrl}/omnexa-driver-home.jpg`] },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const, images: [] }
  ];

  const siteLastModified = new Date("2026-09-09T00:00:00Z");

  const issuePages = canonicalIssues.map((issue) => ({
    url: `${siteUrl}/convergence-brief/${issue.slug}`,
    lastModified: issue.publishedAt ? new Date(`${issue.publishedAt}T00:00:00Z`) : siteLastModified,
    changeFrequency: "monthly" as const,
    priority: issue.slug === "issue-08" ? 0.99 : issue.slug === "issue-07" ? 0.98 : issue.slug === "issue-06" ? 0.97 : issue.slug === "issue-05" ? 0.95 : issue.slug === "issue-04" ? 0.9 : issue.slug === "issue-03" ? 0.88 : 0.85,
    images: [`${siteUrl}/convergence-brief/${issue.slug}/opengraph-image`]
  }));

  const productPages = products.map((product) => ({
    url: `${siteUrl}/work/${product.slug}`,
    lastModified: ["nexasetu", "nexalead"].includes(product.slug) ? new Date("2026-12-10T00:00:00Z") : siteLastModified,
    changeFrequency: "weekly" as const,
    priority: product.slug === "human-machine-sadhana" ? 0.95 : 0.85,
    images: [`${siteUrl}/omnexa-driver-home.jpg`]
  }));

  return [
    ...pages.map((page) => ({
      url: `${siteUrl}${page.path}`,
      lastModified: ["", "/media"].includes(page.path) ? new Date("2027-01-01T10:20:00Z") : [...additions,"/knowledge","/advisory"].includes(page.path) ? new Date("2026-12-15T00:00:00+08:00") : (["", "/dhiraj-kumar", "/consultancy", "/services", "/advisory"].includes(page.path) || page.path.startsWith("/advisory/")) ? new Date("2026-12-14T00:00:00Z") : (page.path === "/work") ? new Date("2026-12-10T00:00:00Z") : page.path === "/media" ? new Date("2026-12-26T00:00:00Z") : page.path === "/india" ? new Date("2026-11-14T00:00:00Z") : page.path === "/knowledge" ? new Date("2026-10-28T00:00:00Z") : siteLastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      images: page.images
    })),
    {url: `${siteUrl}/videos`, lastModified: new Date(videos[0].uploadDate), changeFrequency: "weekly", priority: 0.9},
    ...videos.filter(video=>video.slug!=="nexavirama-powered-by-omnexa").map(video => ({url: `${siteUrl}/videos/${video.slug}`, lastModified: new Date(video.uploadDate), changeFrequency: "monthly" as const, priority: 0.8, videos: [{title:xmlText(video.title),description:xmlText(video.description),thumbnail_loc:`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`,player_loc:`https://www.youtube-nocookie.com/embed/${video.youtubeId}`,publication_date:new Date(video.uploadDate).toISOString()}]})),
    ...serviceSegments.map(segment => ({ url: `${siteUrl}/services/${segment.slug}`, lastModified: new Date("2026-12-01T00:00:00Z"), changeFrequency: "monthly" as const })),
    ...issuePages,
    ...productPages
  ];
}

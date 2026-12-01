import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  const privatePaths = ["/admin", "/admin/", "/api/", "/consultancy/book"];
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths
      },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: privatePaths }
    ],
    sitemap: [
      "https://www.omnexagoc.com/sitemap.xml",
      "https://www.omnexagoc.com/image-sitemap.xml"
    ],
    host: "https://www.omnexagoc.com"
  };
}

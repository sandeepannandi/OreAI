import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://itsore.com";

    const staticPages = [
        "",
        "/privacy",
        "/terms",
        "/usecases/ai-ads",
        "/usecases/brand-videos",
        "/usecases/social-media",
        "/vs/bloom",
        "/vs/canva",
        "/vs/flair",
    ];

    return staticPages.map((page) => ({
        url: `${baseUrl}${page}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: page === "" ? 1 : 0.8,
    }));
}

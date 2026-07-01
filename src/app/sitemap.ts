import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://itsore.com";

    const pages: { path: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }[] = [
        { path: "", changeFrequency: "weekly", priority: 1 },
        { path: "/usecases/ai-ads", changeFrequency: "weekly", priority: 0.9 },
        { path: "/usecases/brand-videos", changeFrequency: "weekly", priority: 0.9 },
        { path: "/usecases/social-media", changeFrequency: "weekly", priority: 0.9 },
        { path: "/usecases/web-design", changeFrequency: "weekly", priority: 0.9 },
        { path: "/vs/canva", changeFrequency: "weekly", priority: 0.8 },
        { path: "/vs/flair", changeFrequency: "weekly", priority: 0.8 },
        { path: "/vs/bloom", changeFrequency: "weekly", priority: 0.8 },
        { path: "/vs/midjourney", changeFrequency: "weekly", priority: 0.8 },
        { path: "/privacy", changeFrequency: "monthly", priority: 0.3 },
        { path: "/terms", changeFrequency: "monthly", priority: 0.3 },
    ];

    return pages.map((page) => ({
        url: `${baseUrl}${page.path}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
    }));
}

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/brand", "/team", "/api", "/auth", "/monitoring", "/join"],
            },
        ],
        sitemap: "https://itsore.com/sitemap.xml",
    };
}

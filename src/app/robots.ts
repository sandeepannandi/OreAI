import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/brand/", "/team/", "/api/"],
            },
        ],
        sitemap: "https://itsore.com/sitemap.xml",
    };
}

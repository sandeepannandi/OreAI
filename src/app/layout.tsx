import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata } from "next";
import { Archivo, Doto, Inter, Playfair_Display, Noto_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const playfairDisplayHeading = Playfair_Display({subsets:['latin'],variable:'--font-heading'});

const notoSans = Noto_Sans({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const doto = Doto({
  subsets: ["latin"],
  variable: "--font-doto",
  axes: ["ROND"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://itsore.com'),
  title: {
    default: "Ore AI | Marketing Tool for On-Brand Images & Videos",
    template: "%s | Ore AI",
  },
  description:
    "Ore AI is the AI-powered brand design tool that extracts your brand identity from any website and generates on-brand marketing images, brand videos, social media content, product shots, and ad creatives in seconds. No design skills needed.",
  keywords: [
    "Ore AI",
    "AI design tool",
    "AI marketing tool",
    "brand design AI",
    "AI brand identity",
    "on-brand image generator",
    "AI video maker",
    "brand video generator",
    "AI ad creative generator",
    "AI product photography",
    "brand image creator",
    "marketing image generator",
    "social media content AI",
    "AI graphic design",
    "brand asset generator",
    "AI marketing content creator",
    "brand kit generator",
    "AI brand guidelines",
    "automated design tool",
    "brand identity AI",
    "AI image generator for brands",
    "marketing video maker AI",
    "brand consistency tool",
    "AI creative automation",
    "brand style extraction",
    "design automation platform",
    "AI powered branding",
    "create brand images AI",
    "generate brand videos AI",
    "AI marketing design",
  ],
  authors: [{ name: "Sandeepan Nandi", url: "https://x.com/SandeepanNandi" }],
  openGraph: {
    title: "Ore AI | Marketing Tool for On-Brand Images & Videos",
    description: "The AI agent that extracts your brand identity and generates on-brand marketing images, videos, social media posts, and ad creatives in seconds.",
    url: "https://itsore.com",
    siteName: "Ore AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ore AI | Marketing Tool for On-Brand Images and Videos",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ore AI | Marketing Tool for On-Brand Images & Videos",
    description: "The AI agent that extracts your brand identity and generates on-brand marketing images, videos, social media posts, and ad creatives in seconds.",
    creator: "@SandeepanNandi",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  verification: {
    google: "u57BaZopXgGthmUT149yI64s-TOh1zduPzicdukXBp8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", notoSans.variable, playfairDisplayHeading.variable)}>
      <body
        className={`${inter.variable} ${playfair.variable} ${archivo.variable} ${doto.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Ore AI",
              "alternateName": ["Ore", "itsore", "Ore AI Design Tool"],
              "url": "https://itsore.com",
              "description": "AI-powered brand design tool for generating on-brand marketing images, videos, and creative assets.",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://itsore.com/?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Ore AI",
              "alternateName": "Ore AI Brand Design Tool",
              "applicationCategory": "DesignApplication",
              "applicationSubCategory": "AI Marketing Design Tool",
              "operatingSystem": "Web",
              "description": "Ore AI is the AI-powered brand design tool that extracts your brand identity from any website URL and generates on-brand marketing images, brand videos, social media content, product shots, and ad creatives in seconds.",
              "url": "https://itsore.com",
              "image": "https://itsore.com/og-image.png",
              "screenshot": "https://itsore.com/og-image.png",
              "featureList": "AI Brand Identity Extraction, On-Brand Image Generation, Brand Video Creation, Social Media Content, Ad Creative Generation, Brand Kit Builder, Design Automation",
              "offers": {
                "@type": "AggregateOffer",
                "lowPrice": "0",
                "highPrice": "280",
                "priceCurrency": "USD",
                "offerCount": "4"
              },
              "author": {
                "@type": "Organization",
                "name": "Ore AI",
                "url": "https://itsore.com"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "ratingCount": "1000",
                "bestRating": "5"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Ore AI",
              "alternateName": "Ore",
              "url": "https://itsore.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://itsore.com/icon.svg",
                "width": 512,
                "height": 512
              },
              "description": "Ore AI is an AI-powered brand design and marketing platform that automates the creation of on-brand images, videos, and marketing assets.",
              "foundingDate": "2025",
              "sameAs": [
                "https://x.com/SandeepanNandi",
                "https://www.instagram.com/itsore.ai",
                "https://discord.gg/MdKNgxwMHg"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer support",
                "url": "https://discord.gg/MdKNgxwMHg",
                "availableLanguage": "English"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is Ore AI and what does it generate?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ore AI is an AI-powered brand design tool that scans your website to extract your brand identity — including colors, typography, logos, and style guidelines — and then generates on-brand marketing images, brand videos, social media posts, product shots, and ad creatives in seconds."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does Ore AI create on-brand marketing images?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ore AI extracts your brand's unique visual identity from your website URL — including color palettes, typography, and logo — then uses this brand DNA to generate marketing images, product shots, sale banners, and social media graphics that are perfectly aligned with your brand."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can Ore AI generate brand videos?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Ore AI includes an AI video engine that turns your brand assets into cinematic marketing videos ready for ads, Instagram reels, TikTok, and YouTube stories — all matching your brand identity automatically."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do I need design skills or files to use Ore AI?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No design skills or files are needed. Just provide your website URL and Ore AI will automatically extract your logos, color palettes, typography, and brand patterns to build a complete brand design system."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How is Ore AI different from Canva or other design tools?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Unlike generic design tools like Canva, Ore AI mines your existing website to capture your exact brand DNA. Every generated image, video, and ad creative is automatically on-brand from the first click — no manual style guides or template customization needed."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What types of marketing content can Ore AI create?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ore AI creates a wide range of marketing content including Instagram posts, LinkedIn graphics, Meta ad creatives, Google ad banners, product photography, brand videos, animated brand assets, sale banners, and social media stories — all on-brand."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How much does Ore AI cost?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ore AI offers a free plan with 2 assets per month. Paid plans start at $29/month for Starter, $49/month for Plus with 4K images and video, and Scale plans from $59-$280/month. Annual billing saves 20%."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is there team access for brand collaboration?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Ore AI's Plus and Scale plans support multi-seat team access with shared brand systems, ensuring your entire design and marketing team stays on-brand."
                  }
                }
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "name": "AI Brand Identity Extraction",
                "serviceType": "Brand Design & Style Analysis",
                "provider": { "@type": "Organization", "name": "Ore AI", "url": "https://itsore.com" },
                "description": "Automatically extract brand colors, fonts, logos, and visual style from any website URL to build a complete brand design system."
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "name": "AI Brand Video Generation",
                "serviceType": "Brand Video Production",
                "provider": { "@type": "Organization", "name": "Ore AI", "url": "https://itsore.com" },
                "description": "Create on-brand marketing videos, animated brand content, and cinematic ad videos using your brand identity in seconds."
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "name": "AI Marketing Image Generation",
                "serviceType": "Marketing Design & Content Generation",
                "provider": { "@type": "Organization", "name": "Ore AI", "url": "https://itsore.com" },
                "description": "Generate on-brand product shots, marketing images, social media graphics, advertisements, and banner ads with AI."
              }
            ])
          }}
        />
        {children}
        <GoogleAnalytics gaId="G-R2C9T5VRJ2" />
      </body>
    </html>
  );
}

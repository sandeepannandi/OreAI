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
  title: "Ore AI | Marketing Tool for On-Brand Images and Videos",
  description:
    "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
  keywords: ["AI", "branding", "brand assets", "style extraction", "design system", "Ore AI"],
  authors: [{ name: "Sandeepan Nandi", url: "https://x.com/SandeepanNandi" }],
  openGraph: {
    title: "Ore AI — Generate On-Brand Images and Videos in Seconds",
    description: "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
    url: "https://itsore.com", // Adjust if needed
    siteName: "Ore AI",
    images: [
      {
        url: "/og-image.png", // Assuming an OG image exists or will be added
        width: 1200,
        height: 630,
        alt: "Ore AI — Brand Assets Made Effortless",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ore AI — Generate On-Brand Images and Videos in Seconds",
    description: "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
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
              "@type": "SoftwareApplication",
              "name": "Ore AI",
              "applicationCategory": "DesignApplication",
              "operatingSystem": "Web",
              "description": "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
              "url": "https://itsore.com",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "author": {
                "@type": "Person",
                "name": "Sandeepan Nandi"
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
              "url": "https://itsore.com",
              "logo": "https://itsore.com/icon.svg",
              "description": "An AI-powered branding platform that automates asset creation.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Online",
                "addressCountry": "Remote"
              },
              "sameAs": [
                "https://x.com/SandeepanNandi",
                "https://www.instagram.com/itsore.ai",
                "https://discord.gg/MdKNgxwMHg"
              ]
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
                  "name": "What does Ore AI generate?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ore AI scans your site to build a living brand system, including colors, typography, logo lockups, and exportable assets."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do I need design files to start?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. Just provide your website URL and Ore AI will extract the brand patterns automatically."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How are credits used?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Each full brand generation consumes one credit. Credits reset monthly on paid plans."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I export assets?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. You can export logos, palettes, and typography tokens for design and code handoff."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is there team access?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Scale and higher plans support multi-seat access with shared brand systems."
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
                "name": "AI Brand Style Extraction",
                "serviceType": "Style Analysis",
                "provider": { "@type": "Organization", "name": "Ore AI" },
                "description": "Automatically extract brand colors, fonts, and tone from any website URL."
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "name": "On-brand Video Generation",
                "serviceType": "Video Production",
                "provider": { "@type": "Organization", "name": "Ore AI" },
                "description": "Create marketing videos using your unique brand identity in seconds."
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "name": "AI Image & Ad Content Creation",
                "serviceType": "Content Generation",
                "provider": { "@type": "Organization", "name": "Ore AI" },
                "description": "Generate on-brand product shots, advertisements, and social media posts."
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

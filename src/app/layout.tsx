import type { Metadata } from "next";
import { Archivo, Doto, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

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
  title: "Ore | Generate brand assets in seconds",
  description:
    "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
  keywords: ["AI", "branding", "brand assets", "style extraction", "design system", "Ore"],
  authors: [{ name: "Sandeepan Nandi", url: "https://x.com/SandeepanNandi" }],
  openGraph: {
    title: "Ore — Generate brand assets in seconds",
    description: "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
    url: "https://tryore.ai", // Adjust if needed
    siteName: "Ore",
    images: [
      {
        url: "/og-image.png", // Assuming an OG image exists or will be added
        width: 1200,
        height: 630,
        alt: "Ore — Brand Assets Made Effortless",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ore — Generate brand assets in seconds",
    description: "The AI agent that mines your website for style and constructs a living brand system and assets in seconds.",
    creator: "@SandeepanNandi",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} ${archivo.variable} ${doto.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

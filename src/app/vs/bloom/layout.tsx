import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs. Bloom AI: Identity-First AI Design | Ore AI",
  description:
    "Why settle for generic visual enhancement? Ore AI mines your brand's unique DNA to ensure absolute brand consistency across social posts, ads, and cinematic videos.",
  keywords: ["Bloom AI alternative", "brand identity AI", "AI design systems", "automated brand assets", "Ore AI vs Bloom AI", "brand-safe AI content"],
  openGraph: {
    title: "Ore AI — The Bloom AI Alternative That Actually Owns Your Style",
    description: "Bloom focuses on generic visual enhancement. Ore AI focuses on your brand's unique DNA. Absolute brand consistency across every pixel.",
    images: ["/og-image.png"],
  },
};

export default function BloomVSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

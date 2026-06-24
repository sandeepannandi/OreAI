import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs. Flair.ai: Automate Your Entire Brand Identity | Ore AI",
  description:
    "Ore AI mines your brand's DNA to generate cohesive, high-conversion assets across social, ads, and video automatically. Don't just build scenes; master your identity with Ore AI.",
  keywords: ["Flair.ai alternative", "product photography AI", "brand automation", "Ore AI vs Flair.ai", "identity-first AI", "on-brand assets"],
  openGraph: {
    title: "Ore AI — The Flair.ai Alternative That Actually Masters Your Identity",
    description: "Flair is for product imagery; Ore AI is for your entire brand identity. Cohesive, high-conversion assets across every channel automatically.",
    images: ["/og-image.png"],
  },
};

export default function FlairVSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

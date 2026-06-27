import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Flair.ai | Brand Identity vs Product Photography",
  description: "Compare Ore AI's brand-first generative design with Flair.ai's product photo tool. Discover which AI marketing tool best fits your brand's video and image needs.",
  keywords: [
    "Ore AI vs Flair",
    "Flair.ai alternative",
    "AI product photography comparison",
    "brand design AI tools",
    "marketing content generator",
    "on-brand image automation",
    "AI video marketing tool",
  ],
  alternates: {
    canonical: "/vs/flair",
  },
};

export default function vsFlairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

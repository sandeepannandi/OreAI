import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs. Canva: The AI Branding Alternative | Ore AI",
  description:
    "Why settle for generic Canva templates? Ore AI's engine mines your brand DNA to construct custom-designed, high-fidelity assets that stay 100% on-brand automatically.",
  keywords: ["Canva alternative", "AI design tool", "brand consistency", "automated branding", "Ore AI vs Canva", "design automation"],
  openGraph: {
    title: "Ore AI — The Canva Alternative That Actually Matches Your Brand",
    description: "No more generic templates. Ore AI constructs assets hard-coded to your brand's unique DNA. Scale content without losing the premium feel.",
    images: ["/og-image.png"],
  },
};

export default function CanvaVSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

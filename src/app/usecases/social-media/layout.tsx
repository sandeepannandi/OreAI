import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "On-Brand Social Media Assets with AI | Ore AI",
  description:
    "Generate high-fidelity social media images that accurately represent your brand. Stop using generic templates; Ore AI constructs custom-designed assets using your unique brand DNA.",
  keywords: ["social media AI", "brand assets", "automated design", "on-brand images", "Ore AI", "social media content"],
  openGraph: {
    title: "Social Media Images That Actually Represent Your Brand | Ore AI",
    description: "Mines your brand DNA to construct high-fidelity social assets that feel custom-designed. Native brand-scale for all platforms.",
    images: ["/og-image.png"],
  },
};

export default function SocialMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

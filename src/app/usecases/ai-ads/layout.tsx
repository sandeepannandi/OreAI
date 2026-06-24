import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Ad Generation for Brands | Ore AI",
  description:
    "Generate conversion-optimized, on-brand AI ads in seconds. Ore AI mines your website for style to create high-throughput ad variants that preserve your core identity and maximize ROAS.",
  keywords: ["AI ads", "ad creative", "marketing automation", "brand-safe AI", "Ore AI", "performance marketing"],
  openGraph: {
    title: "AI Ads That Convert While Protecting Your Brand | Ore AI",
    description: "Construct high-throughput ad variants that preserve your core identity and maximize ROAS with Ore AI's engine.",
    images: ["/og-image.png"],
  },
};

export default function AIAdsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Ads | Ore AI Use Cases",
  description: "Scale your advertising variants while preserving your brand identity with Ore AI's generative ad performance engine.",
  alternates: {
    canonical: "/usecases/ai-ads",
  },
};

export default function AIAdsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

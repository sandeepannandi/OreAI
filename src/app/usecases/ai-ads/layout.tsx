import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Ad Creative Generator | Create On-Brand Ads in Seconds",
  description: "Generate high-converting Meta ads, Google ads, and social media ad creatives with Ore AI. Our AI design tool uses your brand identity to produce on-brand ad images and video ads automatically.",
  keywords: [
    "AI ad generator",
    "AI ad creative",
    "brand ad design",
    "Meta ad creator AI",
    "Google ad banner generator",
    "on-brand ad images",
    "AI advertising design",
    "social media ad maker",
    "marketing ad generator AI",
    "automated ad creative",
  ],
  openGraph: {
    title: "AI Ad Creative Generator | Ore AI",
    description: "Generate high-converting Meta ads, Google ads, and social media ad creatives with AI that follows your brand guidelines.",
    url: "https://itsore.com/usecases/ai-ads",
  },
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

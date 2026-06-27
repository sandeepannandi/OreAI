import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Brand Video Generator | Create Marketing Videos Automatically",
  description: "Create professional on-brand marketing videos, animated brand content, and cinematic ad videos with Ore AI. Turn your brand identity into stunning video content for social media, ads, and campaigns in seconds.",
  keywords: [
    "AI video generator",
    "brand video maker",
    "AI marketing video",
    "on-brand video creator",
    "automated video production",
    "brand video generator AI",
    "social media video maker",
    "AI video ads",
    "brand animation tool",
    "marketing video AI",
  ],
  openGraph: {
    title: "AI Brand Video Generator | Ore AI",
    description: "Create professional on-brand marketing videos and animated brand content with AI that matches your brand identity.",
    url: "https://itsore.com/usecases/brand-videos",
  },
  alternates: {
    canonical: "/usecases/brand-videos",
  },
};

export default function BrandVideosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

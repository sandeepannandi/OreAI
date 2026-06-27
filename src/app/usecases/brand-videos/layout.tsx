import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "On-Brand Videos | Ore AI Use Cases",
  description: "Generate professional, on-brand marketing videos in seconds using your website's unique style DNA.",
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

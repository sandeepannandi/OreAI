import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Bloom AI | Living Brand Systems vs Marketing Content",
  description: "Learn how Ore AI's living brand systems differ from Bloom's marketing generation. Compare the top AI design tools for brand image and video automation.",
  keywords: [
    "Ore AI vs Bloom",
    "Bloom AI alternative",
    "AI brand system comparison",
    "brand identity tools AI",
    "marketing asset generator",
    "AI video production tool",
    "brand consistency AI",
  ],
  alternates: {
    canonical: "/vs/bloom",
  },
};

export default function vsBloomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

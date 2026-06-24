import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cinematic Brand Videos with AI | Ore AI",
  description:
    "Translate your brand identity into cinematic motion without an agency. Ore AI's engine generates high-fidelity marketing videos tied directly to your website's design system.",
  keywords: ["AI video generation", "brand video", "marketing video", "automated video production", "Ore AI", "cinematic AI"],
  openGraph: {
    title: "Cinematic Brand Videos Without The Agency | Ore AI",
    description: "Generate high-conversion cinematic videos built perfectly atop your brand's unique design system with Ore AI.",
    images: ["/og-image.png"],
  },
};

export default function BrandVideosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

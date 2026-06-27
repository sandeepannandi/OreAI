import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Social Media Content Creator | On-Brand Posts & Graphics",
  description: "Automate your social media content with Ore AI. Generate on-brand Instagram posts, LinkedIn graphics, Facebook content, and social media stories using AI that follows your brand guidelines.",
  keywords: [
    "AI social media tool",
    "social media content AI",
    "Instagram post generator AI",
    "LinkedIn graphic maker",
    "brand social media content",
    "AI social media design",
    "on-brand social posts",
    "social media marketing AI",
    "automated social content",
    "AI graphic design social media",
  ],
  openGraph: {
    title: "AI Social Media Content Creator | Ore AI",
    description: "Automate on-brand social media content creation for Instagram, LinkedIn, and more with AI design.",
    url: "https://itsore.com/usecases/social-media",
  },
  alternates: {
    canonical: "/usecases/social-media",
  },
};

export default function SocialMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

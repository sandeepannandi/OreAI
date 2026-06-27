import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Media Posts | Ore AI Use Cases",
  description: "Automate your social media content creation with AI that actually follows your brand guidelines.",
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

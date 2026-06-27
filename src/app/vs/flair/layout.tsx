import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Flair | Generative Branding Comparison",
  description: "Comparing Ore AI's brand-first approach with Flair's product shot generation engine.",
  alternates: {
    canonical: "/vs/flair",
  },
};

export default function vsFlairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

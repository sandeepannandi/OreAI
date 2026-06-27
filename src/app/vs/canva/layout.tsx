import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Canva | AI Brand Design vs Manual Templates",
  description: "Comparing Ore AI's automated brand style extraction with Canva's manual templates. See why Ore AI is the superior AI design tool for automated, on-brand marketing content.",
  keywords: [
    "Ore AI vs Canva",
    "AI design tool comparison",
    "automated brand design",
    "Canva alternative AI",
    "on-brand marketing assets",
    "AI graphic design software",
    "automated design vs templates",
    "brand identity automation",
  ],
  alternates: {
    canonical: "/vs/canva",
  },
};

export default function vsCanvaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

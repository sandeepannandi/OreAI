import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Midjourney | AI Brand Design vs Random Artistic Seeds",
  description: "Comparing Ore AI's automated brand style extraction with Midjourney's manual prompt engineering. See why Ore AI is the superior AI design tool for automated, on-brand graphic design and marketing assets.",
  keywords: [
    "Ore AI vs Midjourney",
    "AI design tool comparison",
    "automated brand design",
    "Midjourney alternative",
    "on-brand marketing assets",
    "AI graphic design software",
    "automated design vs generative art",
    "brand identity automation",
  ],
  alternates: {
    canonical: "/vs/midjourney",
  },
};

export default function vsMidjourneyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

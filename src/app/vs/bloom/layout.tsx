import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Bloom | Brand System vs Asset Generation",
  description: "Understand the differences between Ore AI's living brand systems and Bloom's marketing content tools.",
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

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Ore AI",
  description: "Read the terms and conditions for using Ore AI's brand asset generation platform.",
  robots: "index, follow",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

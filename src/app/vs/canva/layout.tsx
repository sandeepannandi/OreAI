import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ore AI vs Canva | Why Automation Trumps Templates",
  description: "See how Ore AI's generative style extraction compares to manual template-based design in Canva.",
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

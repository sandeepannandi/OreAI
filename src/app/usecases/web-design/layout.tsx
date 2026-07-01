import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Web Design & Landing Page Generator | Ore AI",
  description: "Generate responsive, high-performance landing pages and website layouts with Ore AI. Our AI web design tool builds custom web mockups using your brand identity automatically.",
  keywords: [
    "AI web design",
    "AI landing page generator",
    "brand web design",
    "landing page creator AI",
    "website mockup generator",
    "on-brand website layouts",
    "AI digital agency design",
    "response landing page maker",
    "automated web UI generator",
  ],
  openGraph: {
    title: "AI Web Design & Landing Page Generator | Ore AI",
    description: "Generate responsive, high-performance landing pages and website layouts with AI that matches your exact brand guidelines.",
    url: "https://itsore.com/usecases/web-design",
  },
  alternates: {
    canonical: "/usecases/web-design",
  },
};

export default function WebDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

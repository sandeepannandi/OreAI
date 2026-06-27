import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Ore AI",
  description: "Learn how Ore AI protects your brand data and personal information. Our privacy commitment ensures your brand DNA stays secure.",
  robots: "index, follow",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

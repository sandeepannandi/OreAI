import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: image } = await supabase
    .from("brand_images")
    .select("public_url, prompt")
    .eq("share_slug", slug)
    .eq("is_public", true)
    .single();

  if (!image) return {};

  return {
    title: "AI Generated Artwork",
    description: `Check out this AI-generated image: ${image.prompt}`,
    openGraph: {
      title: "AI Generated Artwork | Ore AI",
      description: image.prompt,
      images: [image.public_url],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "AI Generated Artwork | Ore AI",
      description: image.prompt,
      images: [image.public_url],
    },
  };
}

export default async function SharePage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: image } = await supabase
    .from("brand_images")
    .select("*")
    .eq("share_slug", slug)
    .eq("is_public", true)
    .single();

  if (!image) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white font-archivo selection:bg-black selection:text-white flex flex-col items-center p-6 sm:p-12">
      {/* Updated Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-56 py-4 bg-white/70 backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1">
            <Image
              src="/icon2.webp"
              alt="Ore logo"
              width={28}
              height={28}
              priority
            />
            <span className="font-archivo text-xl font-medium text-black">
              Ore
            </span>
          </Link>
        </div>

        <Link
          href="/"
          className="font-archivo rounded-lg cursor-pointer bg-[#C68E17] px-5 py-2 text-sm font-semibold text-white! hover:bg-[#b07d14] transition-all duration-300"
        >
          Start Creating
        </Link>
      </header>

      <main className="w-full flex flex-col items-center pt-12 pb-0 flex-grow">
        <img 
          src={image.public_url} 
          alt="AI Generated Artwork"
          className="max-w-full h-auto max-h-[70vh] rounded-xl"
        />
      </main>

      {/* Simplified Footer */}
      <footer className="w-full flex justify-center pt-4">
        <p className="text-black/80 text-sm font-medium">
          Created with <Link href="/" className="text-black hover:underline!">Ore AI</Link> - The Brand OS for Businesses
        </p>
      </footer>
    </div>
  );
}

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
    { id: "edit", category: "EDIT IMAGES", title: "AI Precision.", description: "Tweak headlines, swap products, or change backgrounds.", image: "/uploads/edit.png" },
    { id: "resize", category: "SMART RESIZE", title: "One Click.", description: "Instantly adapt assets for every platform.", image: "/uploads/travelpack.jpg" },
    { id: "ads", category: "ADS LIBRARY", title: "Winning Ad Creative.", description: "Explore high-performing ads from top brands.", image: "/uploads/billboard1.webp" },
    { id: "create", category: "CREATE IMAGES", title: "Brand Native Assets.", description: "Product shots, sale banners, and carousels.", image: "/uploads/beverage.jpg" },
    { id: "video", category: "VIDEO ENGINE", title: "Cinematic Motion.", description: "Construct full-scale brand videos in seconds.", image: "/uploads/trainhard.jpg" },
    { id: "quality", category: "4K QUALITY", title: "Pixel Perfect.", description: "High-resolution visuals ready for print.", image: "/uploads/marshall.jpg" },
    { id: "ideas", category: "IDEAS", title: "AI Creative Strategist.", description: "Get campaign ideas based on your brand DNA.", image: "/uploads/blueprint.webp" },
    { id: "consult", category: "BRAND CONSULT", title: "Strategic Partner.", description: "Instant insights on positioning and voice.", image: "/uploads/botanical.webp" }
];

export default function Features() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const sections = gsap.utils.toArray(".feature-section");
            
            sections.forEach((section: any) => {
                ScrollTrigger.create({
                    trigger: section,
                    start: "top top",
                    end: "bottom top",
                    pin: true,
                    pinSpacing: true,
                    scrub: true,
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="bg-[#030303] py-20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="font-playfair text-4xl md:text-5xl font-medium text-white mb-6">
                        Your entire brand, <br />
                        <span className="italic text-[#C68E17]">automated by AI.</span>
                    </h2>
                    <p className="font-archivo text-white/60 text-sm max-w-lg mx-auto">
                        Stop wasting weeks on design. Ore transforms your website URL into a production-ready brand library in seconds.
                    </p>
                </div>

                {features.map((feature) => (
                    <div 
                        key={feature.id} 
                        className="feature-section h-screen flex items-center justify-center gap-12 relative bg-[#030303]"
                    >
                        <div className="w-full md:w-5/12">
                            <span className="font-archivo text-[9px] font-bold tracking-[0.2em] text-[#C68E17] uppercase bg-[#C68E17]/10 px-2 py-1 rounded">
                                {feature.category}
                            </span>
                            <h3 className="font-playfair text-4xl text-white mt-4 mb-4 leading-tight">
                                {feature.title}
                            </h3>
                            <p className="font-archivo text-base text-white/50 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                        <div className="w-full md:w-6/12 h-[350px] relative rounded-xl overflow-hidden shadow-2xl">
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

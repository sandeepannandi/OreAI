import { motion } from "framer-motion";
import Image from "next/image";
import EditImageAnimation from "@/components/features/EditImageAnimation";
import SmartResizeAnimation from "@/components/features/SmartResizeAnimation";
import AdsLibraryAnimation from "@/components/features/AdsLibraryAnimation";

export default function Features() {
    const features = [
        {
            id: "edit",
            category: "EDIT IMAGES",
            title: "AI Precision.",
            description: "Tweak headlines, swap products, or change backgrounds.",
            image: "/uploads/edit.png",
            className: "col-span-1 row-span-1",
            animation: <EditImageAnimation />
        },
        {
            id: "resize",
            category: "SMART RESIZE",
            title: "One Click.",
            description: "Instantly adapt assets for every platform.",
            image: "/uploads/travelpack.jpg",
            className: "col-span-1 row-span-1",
            animation: <SmartResizeAnimation />
        },
        {
            id: "ads",
            category: "ADS LIBRARY",
            title: "Access 10,000+ winning ad creative.",
            description: "Explore high-performing ads from top brands and build your own with AI.",
            image: "/uploads/billboard1.webp",
            className: "col-span-2 row-span-1",
            animation: <AdsLibraryAnimation />
        },
        {
            id: "create",
            category: "CREATE IMAGES",
            title: "Brand Native Assets.",
            description: "Product shots, sale banners, and carousels – Ore makes it.",
            image: "/uploads/beverage.jpg",
            className: "col-span-1 row-span-2"
        },
        {
            id: "video",
            category: "VIDEO ENGINE",
            title: "Cinematic Brand Motion.",
            description: "Construct full-scale brand videos in seconds. Just type your vision and watch Ore animate.",
            image: "/uploads/trainhard.jpg",
            className: "col-span-2 row-span-1"
        },
        {
            id: "quality",
            category: "4K QUALITY",
            title: "Pixel Perfect.",
            description: "High-resolution visuals ready for print and digital.",
            image: "/uploads/marshall.jpg",
            className: "col-span-1 row-span-1"
        },
        {
            id: "ideas",
            category: "IDEAS",
            title: "AI Creative Strategist.",
            description: "Get campaign ideas and visual concepts based on your brand DNA.",
            image: "/uploads/blueprint.webp",
            className: "col-span-2 row-span-1"
        },
        {
            id: "consult",
            category: "BRAND CONSULT",
            title: "Strategic Partner.",
            description: "Instant insights on market positioning and voice.",
            image: "/uploads/botanical.webp",
            className: "col-span-1 row-span-1"
        }
    ];

    return (
        <section id="features" className="py-32 px-5 md:px-10 lg:px-10 bg-[#030303]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6"
                    >
                        Your entire brand, <br />
                        <span className="italic text-[#C68E17]">automated by AI.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-white/80 text-sm max-w-lg mx-auto"
                    >
                        Stop wasting weeks on design. Ore transforms your website URL into a production-ready brand library in seconds.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-none lg:grid-rows-3 gap-4">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className={`rounded-xl bg-white/[0.03] border border-white/[0.08] overflow-hidden flex flex-col transition-all duration-500 ${feature.className}`}
                        >
                            {/* Image Placeholder at Top */}
                            <div className="relative flex-1 min-h-[160px] overflow-hidden bg-white/[0.02]">
                                <div className="absolute inset-0 to-transparent z-10" />
                                {feature.animation ? (
                                    feature.animation
                                ) : (
                                    <Image
                                        src={feature.image}
                                        alt={feature.title}
                                        fill
                                        className="object-cover"
                                    />
                                )}
                            </div>

                            {/* Content at Bottom */}
                            <div className="p-6 md:p-5 flex flex-col">
                                <div className="mb-3">
                                    <span className="font-archivo text-[8px] font-semibold tracking-[0.16em] text-[#C68E17] bg-[#C68E17]/10 px-2 py-1 rounded-md border border-[#C68E17]/20 uppercase">
                                        {feature.category}
                                    </span>
                                </div>
                                <h3 className="font-playfair text-xl md:text-2xl font-medium text-white mb-2 leading-tight">
                                    {feature.title}
                                </h3>
                                <p className="font-archivo text-white/50 text-[13px] md:text-[14px] leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

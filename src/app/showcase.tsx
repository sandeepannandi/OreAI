import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const showcaseItems = [
    { brand: "Sneakers", type: "Story", image: "/uploads/nike.jpg" },
    { brand: "Audio", type: "Editorial", image: "/uploads/marshall.jpg" },
    { brand: "Travel", type: "Flat Lay", image: "/uploads/travelpack.jpg" },
    { brand: "Skincare", type: "Ad Creative", image: "/uploads/skincare.jpg" },
    { brand: "Jewellery", type: "Instagram Post", image: "/uploads/nua.jpg" },
    { brand: "Cosmetics", type: "Instagram Story", image: "/uploads/aethera.jpg" },
    { brand: "Beverage", type: "Product Ad", image: "/uploads/beverage.jpg" },
    { brand: "Furniture", type: "Product Shot", image: "/uploads/furniture.jpg" },
    { brand: "Activewear", type: "Campaign", image: "/uploads/newbalance.jpg" },
    { brand: "Bags", type: "Product Shot", image: "/uploads/bags.jpg" },
    { brand: "Activewear", type: "Story", image: "/uploads/trainhard.jpg" },
    { brand: "Body Wash", type: "Product Shot", image: "/uploads/wash.jpg" },
    { brand: "Watch", type: "Social Post", image: "/uploads/watch.jpg" },
];

const row1 = showcaseItems.slice(0, 6);
const row2 = showcaseItems.slice(6);

const ScrollingRow = ({ items, reverse = false }: { items: typeof showcaseItems, reverse?: boolean }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [contentWidth, setContentWidth] = useState(0);

    useEffect(() => {
        if (scrollRef.current) {
            // We measure half the scrollWidth because we duplicated the items
            setContentWidth(scrollRef.current.scrollWidth / 2);
        }
        
        // Recalculate on window resize
        const handleResize = () => {
            if (scrollRef.current) {
                setContentWidth(scrollRef.current.scrollWidth / 2);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [items]);

    return (
        <div className="flex overflow-hidden h-[300px] md:h-[450px]">
            <motion.div
                ref={scrollRef}
                animate={{
                    x: reverse ? [-contentWidth, 0] : [0, -contentWidth]
                }}
                transition={{
                    duration: 50,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop"
                }}
                className="flex w-max"
            >
                {[...items, ...items].map((item, index) => (
                    <div
                        key={index}
                        className="h-full relative flex-shrink-0 px-2"
                    >
                        <div className="h-full relative rounded-2xl overflow-hidden group bg-white/[0.02] border border-white/5">
                            <img
                                src={item.image}
                                alt={`${item.brand} - ${item.type}`}
                                className="h-full w-auto object-cover transition-all duration-500"
                                onLoad={() => {
                                    // Recalculate width as images load
                                    if (scrollRef.current) {
                                        setContentWidth(scrollRef.current.scrollWidth / 2);
                                    }
                                }}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                            <div className="absolute bottom-8 left-8 z-10 text-left">
                                <h4 className="font-playfair text-xl md:text-2xl text-white font-medium mb-1 whitespace-nowrap">
                                    {item.brand}
                                </h4>
                                <p className="font-archivo text-white/60 text-xs md:text-sm tracking-wider uppercase font-medium whitespace-nowrap">
                                    {item.type}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default function Showcase() {
    return (
        <section className="py-24 bg-[#030303] overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-5 mb-16">
                <div className="text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-white mb-6"
                    >
                        Design that feels like <br />
                        <span className="italic text-[#C68E17]">your brand.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-white/80 text-sm max-w-lg mx-auto"
                    >
                        Every asset you see here was constructed by Ore from a single URL. Experience the power of automated visual identity.
                    </motion.p>
                </div>
            </div>

            <div className="space-y-4">
                <ScrollingRow items={row1} />
                <ScrollingRow items={row2} reverse />
            </div>

        </section>
    );
}

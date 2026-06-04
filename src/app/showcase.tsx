import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionTag } from "../components/section-tag";

const showcaseItems = [
    { image: "/uploads/nike.jpg" },
    { image: "/uploads/marshall.jpg" },
    { image: "/uploads/travelpack.jpg" },
    { image: "/uploads/skincare.jpg" },
    { image: "/uploads/nua.jpg" },
    { image: "/uploads/aethera.jpg" },
    { image: "/uploads/beverage.jpg" },
    { image: "/uploads/furniture.jpg" },
    { image: "/uploads/newbalance.jpg" },
    { image: "/uploads/bags.jpg" },
    { image: "/uploads/trainhard.jpg" },
    { image: "/uploads/wash.jpg" },
    { image: "/uploads/watch.jpg" },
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
                        <div className="h-full relative rounded-2xl overflow-hidden group bg-black/[0.02] border border-black/5">
                            <img
                                src={item.image}
                                className="h-full w-auto object-cover transition-all duration-500"
                                onLoad={() => {
                                    // Recalculate width as images load
                                    if (scrollRef.current) {
                                        setContentWidth(scrollRef.current.scrollWidth / 2);
                                    }
                                }}
                            />
                            
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default function Showcase() {
    return (
        <section className="pb-30 pt-20 bg-white overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-5 mb-16">
                <div className="text-center">
                    <SectionTag text="Showcase" />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-playfair text-3xl md:text-5xl font-medium text-black mb-6"
                    >
                        Design that feels like <br />
                        <span className="italic text-[#C68E17]">your brand.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-archivo text-black/70 text-sm max-w-lg mx-auto"
                    >
                        Every asset you see here was constructed by Ore from a single URL. Experience the power of automated visual identity.
                    </motion.p>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
            >
                <ScrollingRow items={row1} />
                <ScrollingRow items={row2} reverse />
            </motion.div>

        </section>
    );
}

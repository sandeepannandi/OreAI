import { motion } from "framer-motion";
import Image from "next/image";

const showcaseItems = [
    { brand: "Skincare", type: "Ad Creative", image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Nua", type: "Instagram Post", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Aethera", type: "Instagram Story", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Nua", type: "Website Hero", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200", width: "w-[350px] md:w-[500px]", aspect: "aspect-[16/7]" },
    { brand: "Furniture", type: "Product Shot", image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Aethera", type: "Website Shot", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1200", width: "w-[350px] md:w-[500px]", aspect: "aspect-[16/7]" },
    { brand: "Bags", type: "Product Shot", image: "https://images.unsplash.com/photo-1584917033904-493867b8a282?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Makeup", type: "Product Shot", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Candles", type: "Ad Creative", image: "https://images.unsplash.com/photo-1603006375271-7f3b904bb152?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
    { brand: "Aethera", type: "Instagram Post", image: "https://images.unsplash.com/photo-1620917670397-dc7bc45e6976?auto=format&fit=crop&q=80&w=800", width: "w-[220px] md:w-[280px]", aspect: "aspect-square" },
];

const row1 = showcaseItems.slice(0, 5);
const row2 = showcaseItems.slice(5, 10);

const ScrollingRow = ({ items, reverse = false }: { items: typeof showcaseItems, reverse?: boolean }) => {
    return (
        <div className="flex overflow-hidden">
            <motion.div
                animate={{
                    x: reverse ? ["-50%", "0%"] : ["0%", "-50%"]
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="flex gap-4 pr-4"
            >
                {[...items, ...items].map((item, index) => (
                    <div
                        key={index}
                        className={`${item.width} ${item.aspect} relative rounded-[1rem] overflow-hidden group bg-white/[0.02] border border-white/5 flex-shrink-0`}
                    >
                        <Image
                            src={item.image}
                            alt={`${item.brand} - ${item.type}`}
                            fill
                            className="object-cover opacity-100 group-hover:opacity-100 transition-opacity duration-500"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                        <div className="absolute bottom-6 left-6 z-10 text-left">
                            <h4 className="font-playfair text-lg md:text-xl text-white font-medium mb-0.5 whitespace-nowrap">
                                {item.brand}
                            </h4>
                            <p className="font-archivo text-white/60 text-[9px] md:text-xs tracking-wider uppercase font-medium whitespace-nowrap">
                                {item.type}
                            </p>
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

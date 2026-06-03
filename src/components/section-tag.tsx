import { motion } from "framer-motion";

interface SectionTagProps {
    text: string;
}

export function SectionTag({ text }: SectionTagProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-6"
        >
            <div className="bg-[#C68E17]/10 px-3 py-1 rounded-md">
                <span className="text-center font-archivo text-xs font-medium text-[#C68E17] uppercase">
                    {text}
                </span>
            </div>
        </motion.div>
    );
}

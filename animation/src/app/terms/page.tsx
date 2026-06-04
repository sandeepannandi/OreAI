"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import sparkleData from "../../../public/sparkle.json";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";

export default function TermsOfService() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringLaunch, setIsHoveringLaunch] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white text-black font-archivo selection:bg-ore-gold/30">
      <AnimatePresence>
        {isHoveringLaunch && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="pointer-events-none fixed z-[9999] w-40 h-40 overflow-hidden rotate-180"
            style={{ left: mousePos.x - 45, top: mousePos.y - 35 }}
          >
            <Lottie animationData={sparkleData} loop={true} />
          </motion.div>
        )}
      </AnimatePresence>

      <Header 
        onMouseEnter={() => setIsHoveringLaunch(true)} 
        onMouseLeave={() => setIsHoveringLaunch(false)} 
      />

      <main className="flex-grow pt-24 pb-20 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="p-8 md:p-12 lg:p-16">
            <header className="mb-12 text-center pb-12">
              <h1 className="font-playfair text-4xl md:text-5xl font-medium mb-4 text-black">
                Terms of Service
              </h1>
              <p className="font-archivo text-black/60 text-sm">
                Last updated: June 4, 2026
              </p>
            </header>

            <div className="space-y-12 font-archivo text-black/80 leading-relaxed">
              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">1. Acceptance of Service</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                  <li><strong>Binding Agreement:</strong> Utilization of Animation Studio constitutes a full legal acceptance of these terms.</li>
                  <li><strong>Access Rights:</strong> Access is provided strictly for individuals who meet the age of majority in their jurisdiction.</li>
                  <li><strong>Account Security:</strong> You are solely responsible for maintaining the confidentiality of your studio login credentials.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">2. License & Ownership</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>User Content:</strong> You retain 100% ownership and copyright of all animations and assets exported from the studio.</li>
                   <li><strong>Revocable License:</strong> We grant you a non-transferable license to use our animation tools for commercial or personal projects.</li>
                   <li><strong>Prohibited Actions:</strong> Reverse-engineering, decompiling, or scraping the animation engine is strictly prohibited.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">3. Payments & Lifetimes</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Fee Structure:</strong> The "Lifetime Studio" access is a one-time $19 payment handled via Dodo Payments.</li>
                   <li><strong>Refund Policy:</strong> All digital transactions are final and non-refundable due to the immediate un-locking of premium features.</li>
                   <li><strong>Continuous Access:</strong> Lifetime access refers to the life of the Animation Studio product and its cloud services.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">4. Content Guidelines</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Intellectual Property:</strong> Users must possess all rights to the logos and images uploaded for animation.</li>
                   <li><strong>Ethical Usage:</strong> Prohibited generation of defamatory, harmful, or legally unauthorized content using our engine.</li>
                   <li><strong>Service Integrity:</strong> Any attempt to disrupt the rendering infrastructure will result in immediate account termination.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">5. Limitations & Liability</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>"As Is" Basis:</strong> The service is provided without warranties of any kind regarding rendering uptime or absolute accuracy.</li>
                   <li><strong>Damage Limits:</strong> Ore AI is not liable for indirect or consequential damages arising from the use of the platform.</li>
                   <li><strong>Infrastructure Changes:</strong> We reserve the right to modify or adjust studio features to improve performance and stability.</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import sparkleData from "../../../public/sparkle.json";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";

export default function PrivacyPolicy() {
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
    <div className="flex flex-col min-h-screen bg-white text-black font-archivo">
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
                Privacy Policy
              </h1>
              <p className="font-archivo text-black/60 text-sm">
                Last updated: June 4, 2026
              </p>
            </header>

            <div className="space-y-12 font-archivo text-black/80 leading-relaxed">
              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">1. Information Collection</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                  <li><strong>Account Credentials:</strong> Secure email and profile data managed via Supabase authentication.</li>
                  <li><strong>Active Assets:</strong> Storage of logos, images, and brand assets required for animation generation.</li>
                  <li><strong>Usage Metrics:</strong> Anonymous interaction data used solely to optimize the studio performance.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">2. Data Usage & AI</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Generation:</strong> Assets are used strictly for orchestrating your specific motion presets.</li>
                   <li><strong>Model Training:</strong> We never utilize your private creative assets to train public AI models.</li>
                   <li><strong>Isolated Rendering:</strong> Computation of temporary frames occurs in secure, sandbox environments.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">3. Third-Party Partners</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Infrastructure:</strong> Cloudflare R2 provides encrypted storage for all persistent media assets.</li>
                   <li><strong>Transactions:</strong> Dodo Payments manages PCI-compliant billing without sharing financial data with us.</li>
                   <li><strong>Authentication:</strong> Supabase provides enterprise-grade security for your account access.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">4. Your Data Rights</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Full Portability:</strong> You may request a complete export of your hosted animation assets at any time.</li>
                   <li><strong>Total Erasure:</strong> All data associated with your account can be permanently deleted upon request.</li>
                   <li><strong>Transparent Access:</strong> Direct insight into what data is stored and how it facilitates your studio experience.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">5. Legal Compliance</h2>
                <ul className="list-disc list-inside mt-4 space-y-3 ml-4 text-black/70">
                   <li><strong>Global Standards:</strong> Strict adherence to GDPR and CCPA protocols for all international users.</li>
                   <li><strong>Policy Updates:</strong> Material changes to data handling will be notified via the primary account email.</li>
                   <li><strong>Security Protocols:</strong> Continuous monitoring and encryption of all data in transit and at rest.</li>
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

"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { supabaseClient } from "@/lib/supabaseClient";
import SignInModal from "../signinmodal";

export default function TermsOfServicePage() {
  const [isAuthed, setIsAuthed] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalId = React.useId();

  useEffect(() => {
    const fetchSession = async () => {
      const { data } = await supabaseClient.auth.getSession();
      setIsAuthed(!!data.session);
    };
    fetchSession();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Navbar 
        isAuthed={isAuthed} 
        isResourcesOpen={isResourcesOpen} 
        setIsResourcesOpen={setIsResourcesOpen} 
        onSignInClick={() => setIsModalOpen(true)}
      />

      <main className="flex-grow pt-24 pb-20 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="p-8 md:p-12 lg:p-16">
            <header className="mb-12 text-center">
              <h1 className="font-playfair text-4xl md:text-5xl font-medium mb-4 text-black">
                Terms of Service
              </h1>
              <p className="font-archivo text-black/60 text-sm">
                Last updated: May 25, 2026
              </p>
            </header>

            <div className="space-y-12 font-archivo text-black/80 leading-relaxed">
              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">1. Agreement to Terms</h2>
                <p>
                  By accessing or using Ore AI (the "Service"), provided by Ore AI, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">2. Description of Service</h2>
                <p>
                  Ore AI is an AI-powered platform designed to generate, manage, and optimize brand assets, including but not limited to videos, images, social media posts, and brand guidelines for businesses and teams.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">3. User Accounts & Subscriptions</h2>
                <ul className="list-disc list-inside mt-4 space-y-2 ml-4 text-black/70">
                  <li><strong>Accounts:</strong> You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials.</li>
                  <li><strong>Subscription Plans:</strong> We offer various tiers including a "Scale Plan" for teams. Fees are non-refundable except as required by law.</li>
                  <li><strong>Credits:</strong> Generation of assets may consume "Credits". Unused credits may expire depending on your plan tier.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">4. Acceptable Use</h2>
                <p>You agree not to use the Service to:</p>
                <ul className="list-disc list-inside mt-4 space-y-2 ml-4 text-black/70">
                  <li>Generate content that is illegal, harmful, or promotes discrimination.</li>
                  <li>Violate the intellectual property rights of any third party.</li>
                  <li>Reverse-engineer or attempt to extract the source code of the platform.</li>
                  <li>Use automated scripts to scrape or interact with the platform without authorization.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">5. AI-Generated Content</h2>
                <p>
                  The Service uses artificial intelligence to generate content. You acknowledge that:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2 ml-4 text-black/70">
                  <li><strong>Ownership:</strong> You own the outputs generated specifically for you using our platform, subject to your compliance with these terms and payment of applicable fees.</li>
                  <li><strong>License to Ore AI:</strong> You grant us a worldwide, non-exclusive license to host, store, and process your inputs and outputs to provide and improve the Service.</li>
                  <li><strong>Accuracy:</strong> AI-generated content may occasionally be inaccurate, biased, or not unique. Similar outputs may be generated for other users.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">6. Third-Party Content & Websites</h2>
                <p>
                  Our Service may analyze your website or third-party URLs to extract brand data. We are not responsible for the content or accuracy of third-party websites. You represent that you have the right to provide any URL you input for analysis.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">7. Limitation of Liability</h2>
                <p>
                  Ore AI and its affiliates shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Service. The Service is provided "as is" and "as available".
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">8. Termination</h2>
                <p>
                  We reserve the right to suspend or terminate your account at our sole discretion, without notice, for behavior that violates these terms or is harmful to other users or the platform.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">9. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Ore AI is incorporated, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">10. Contact Us</h2>
                <p>
                  For legal inquiries or questions regarding these terms, please contact: <a href="mailto:support@itsore.com" className="hover:underline! font-semibold">support@itsore.com</a>
                </p>
              </section>

              
            </div>
          </div>
        </div>
      </main>

      <Footer onTermsClick={() => {}} onPrivacyClick={() => {}} />
      <SignInModal id={modalId} open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

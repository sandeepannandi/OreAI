"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { supabaseClient } from "@/lib/supabaseClient";
import SignInModal from "../signinmodal";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
              <p className="font-archivo text-black/60 text-sm">
                Last updated: May 25, 2026
              </p>
            </header>

            <div className="space-y-12 font-archivo text-black/80 leading-relaxed">
              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">1. Introduction</h2>
                <p>
                  Welcome to Ore AI. We are committed to protecting your privacy and ensuring the
                  security of your personal information. This Privacy Policy explains how we collect,
                  use, and safeguard your data when you use our AI-powered brand asset generation
                  platform. By using Ore AI, you agree to the collection and use of information in accordance with this policy.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">2. Information We Collect</h2>
                
                <h3 className="font-semibold text-black mt-6 mb-2">2.1 Personal Data</h3>
                <p>When you create an account or interact with our service, we may collect:</p>
                <ul className="list-disc list-inside mt-2 space-y-2 ml-4 text-black/70">
                  <li>Identified Information: Name and email address.</li>
                  <li>Billing Information: Credit card details and billing address (processed via secure payment processor Dodo Payments).</li>
                  <li>Collaboration Data: Information about teams you join or create.</li>
                </ul>

                <h3 className="font-semibold text-black mt-6 mb-2">2.2 Brand & Creative Data</h3>
                <p>To provide our AI services, we collect and process:</p>
                <ul className="list-disc list-inside mt-2 space-y-2 ml-4 text-black/70">
                  <li>Website URLs provided for brand analysis.</li>
                  <li>Brand assets (logos, colors, fonts) you upload or we extract.</li>
                  <li>AI-generated outputs (videos, images, social posts) created on our platform.</li>
                  <li>Input prompts and brand voice descriptions.</li>
                </ul>

                <h3 className="font-semibold text-black mt-6 mb-2">2.3 Usage & Technical Data</h3>
                <p>We automatically collect:</p>
                <ul className="list-disc list-inside mt-2 space-y-2 ml-4 text-black/70">
                  <li>Log Data: IP address, browser type, pages visited, and time spent on the site.</li>
                  <li>Cookies: To maintain your session and remember your preferences.</li>
                  <li>Performance Data: Error reports and system performance metrics.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">3. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul className="list-disc list-inside mt-4 space-y-2 ml-4 text-black/70">
                  <li>Operate, maintain, and provide the features of Ore AI.</li>
                  <li>Personalize your experience and improve our AI models.</li>
                  <li>Process payments and manage your subscription.</li>
                  <li>Send administrative information, such as updates to our terms.</li>
                  <li>Provide customer support and respond to your inquiries.</li>
                  <li>Detect, prevent, and address technical issues or fraudulent activity.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">4. Data Sharing & Third-Party Services</h2>
                <p>We do not sell your personal data. We share information only with trusted service providers to facilitate our platform:</p>
                <ul className="list-disc list-inside mt-4 space-y-2 ml-4 text-black/70">
                  <li>AI Infrastructure: Providers like OpenAI, Groq, and Llama for content generation.</li>
                  <li>Cloud & Hosting: Vercel, Supabase, and Railway for infrastructure.</li>
                  <li>Payments: Dodo Payments for secure transaction processing.</li>
                  <li>Analytics: Tools like Google Analytics to understand platform usage.</li>
                </ul>
                <p className="mt-4">
                  All third-party providers are vetted for their security practices and are prohibited from using your data for any other purpose.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">5. Data Retention & Security</h2>
                <p>
                  We retain your information for as long as your account is active or as needed to provide you services. We implement industry-standard security measures (encryption at rest and in transit) to protect your data. However, please be aware that no method of electronic transmission is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">6. Data Deletion and Access Rights</h2>
                <p>
                  Depending on your location (including GDPR and CCPA jurisdictions), you have the right to access, export, or request the deletion of your personal data. 
                </p>
                <p className="mt-4">
                  To exercise these rights, including requests for data deletion or access to the information we hold about you, please email us directly at: <a href="mailto:support@itsore.com" className="hover:underline! font-semibold">support@itsore.com</a>
                </p>
                <p className="mt-4">
                  We will process your request within the timeframe required by applicable law (typically 30 days for GDPR).
                </p>
              </section>

              <section>
                <h2 className="font-playfair text-2xl font-semibold mb-4 text-black">7. Updates to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any
                  material changes by posting the new policy on this page and updating the "Last
                  updated" date. Your continued use of the service after changes constitutes
                  acceptance of the updated policy.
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

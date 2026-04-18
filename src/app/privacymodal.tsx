"use client";

type PrivacyModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

export default function PrivacyModal({ id, open, onClose }: PrivacyModalProps) {
  return (
    <div
      id={id}
      className={`fixed inset-0 z-[999] flex items-center justify-center px-4 transition-all duration-200 ${
        open
          ? "pointer-events-auto opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
      } bg-black/40`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-3xl max-h-[90vh] transform rounded-2xl bg-white/98 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 overflow-hidden ${
          open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <div className="overflow-y-auto custom-scrollbar-light max-h-[90vh] p-6 md:p-8">
          <div className="flex items-start justify-center gap-4">
            <div>
              <h2
                id={`${id}-title`}
                className="font-playfair text-3xl font-medium text-[#000] justify-center items-center text-center"
              >
                Privacy Policy
              </h2>
              <p className="font-archivo mt-1 text-sm text-[#4b4b4b]">
                Last updated: December 5, 2025
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6 font-archivo text-sm text-[#444] leading-relaxed">
          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Introduction</h3>
            <p>
              Welcome to Ore. We are committed to protecting your privacy and ensuring the
              security of your personal information. This Privacy Policy explains how we collect,
              use, and safeguard your data when you use our AI-powered brand asset generation
              platform.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Information We Collect</h3>
            
            <h4 className="font-semibold text-[#111] mt-3 mb-1">Account Information</h4>
            <p>When you create an account, we collect:</p>
            <ul className="list-disc list-inside mt-1 space-y-1 ml-4">
              <li>Email address</li>
              <li>Name</li>
            </ul>

            <h4 className="font-semibold text-[#111] mt-3 mb-1">Brand Data</h4>
            <p>When you use our service, we collect:</p>
            <ul className="list-disc list-inside mt-1 space-y-1 ml-4">
              <li>Website URLs you provide for brand analysis</li>
              <li>Publicly available content from those websites (respecting robots.txt)</li>
              <li>Brand assets and images we generate for you</li>
              <li>Your preferences and customizations</li>
            </ul>

            <h4 className="font-semibold text-[#111] mt-3 mb-1">Usage Information</h4>
            <p>We automatically collect:</p>
            <ul className="list-disc list-inside mt-1 space-y-1 ml-4">
              <li>Device and browser information</li>
              <li>Usage patterns and feature interactions</li>
              <li>Error logs and performance data</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">How We Use Your Information</h3>
            <p>We use your information to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
              <li>Provide and improve our brand generation services</li>
              <li>Analyze websites to extract brand characteristics</li>
              <li>Generate AI-powered brand assets</li>
              <li>Communicate with you about your account and updates</li>
              <li>Ensure the security and integrity of our platform</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Third-Party Services</h3>
            <p>We work with trusted third-party services for:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
              <li>AI image generation</li>
              <li>Website content extraction</li>
              <li>Cloud storage and hosting</li>
              <li>Authentication</li>
              <li>Analytics</li>
              <li>Payment processing</li>
            </ul>
            <p className="mt-2">
              These services have access only to the data necessary to perform their functions and
              are obligated to protect your information.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Data Retention</h3>
            <p>
              We retain your account information and generated assets for as long as your account
              is active. You can request deletion of your account and associated data at any time by
              contacting us. Some data may be retained as required by law or for legitimate business
              purposes.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Your Rights</h3>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Export your data in a portable format</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, please contact us at{" "}
              <a href="mailto:support@ore.ai" className="text-[#C68E17] hover:underline">
                support@ore.ai
              </a>
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Security</h3>
            <p>
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the internet is 100% secure, and
              we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Updates to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              material changes by posting the new policy on this page and updating the "Last
              updated" date. Your continued use of the service after changes constitutes
              acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Contact Us</h3>
            <p>
              If you have questions about this Privacy Policy or how we handle your data, please
              contact us at{" "}
              <a href="mailto:support@ore.ai" className="text-[#C68E17] hover:underline">
                support@ore.ai
              </a>
            </p>
          </section>

          <div className="pt-4 border-t border-[#e9e9e9] mt-6">
            <p className="font-archivo text-xs text-[#888]">
              © 2025 Ore. All rights reserved.
            </p>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

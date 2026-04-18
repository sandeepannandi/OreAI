"use client";

type TermsModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

export default function TermsModal({ id, open, onClose }: TermsModalProps) {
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
                Terms of Service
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
              Welcome to Ore. By accessing or using our service, you agree to be bound by these
              Terms of Service. Please read them carefully before using our AI-powered brand asset
              generation platform.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Using Our Service</h3>
            <p>When using Ore, you agree to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
              <li>Use the service for its intended purpose of brand asset generation</li>
              <li>Provide accurate account information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Not use the service for any illegal or unauthorized purpose</li>
              <li>Not attempt to harm, disrupt, or reverse-engineer the service</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Website Analysis</h3>
            <p>
              When you provide a URL for brand analysis, our service accesses publicly available
              content from that website. We respect robots.txt directives and only collect
              information that is publicly accessible. We do not access password-protected areas
              or circumvent access controls.
            </p>
            <p className="mt-2">
              Ore is not responsible for the content, accuracy, or availability of any
              third-party websites analyzed through our service. We make no representations or
              warranties regarding third-party content.
            </p>
            <p className="mt-2">
              Website owners who wish to exclude their site from our analysis may do so via
              robots.txt or by contacting us at support@ore.ai
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">
              Ownership of Generated Content
            </h3>
            <p>
              You retain ownership of the brand assets generated through our service. Once generated,
              these assets are yours to use for your business purposes. We do not claim ownership
              over your generated content.
            </p>
            <p className="mt-2">
              You grant us a limited license to store and process your generated content solely to
              provide and improve the service.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">
              AI-Generated Content Disclaimer
            </h3>
            <p>Our service uses artificial intelligence to generate brand assets. You acknowledge that:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
              <li>
                AI-generated content is provided "as is" without warranties of any kind
              </li>
              <li>
                Generated assets may not be unique and similar outputs may be generated for other
                users
              </li>
              <li>You are responsible for reviewing generated assets before using them</li>
              <li>
                We do not guarantee that generated content is suitable for any particular purpose
              </li>
              <li>We are not responsible for how you choose to use generated assets</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Limitation of Liability</h3>
            <p>
              To the maximum extent permitted by law, Ore and its affiliates shall not be liable
              for any indirect, incidental, special, consequential, or punitive damages, or any loss
              of profits or revenues, whether incurred directly or indirectly, or any loss of data,
              use, goodwill, or other intangible losses, resulting from your use of the service.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Account Termination</h3>
            <p>
              You may delete your account at any time by contacting us. Upon deletion, we will
              remove your personal information and generated content, except as required by law or
              for legitimate business purposes.
            </p>
            <p className="mt-2">
              We reserve the right to suspend or terminate accounts that violate these terms or
              engage in abusive behavior, with or without notice.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Service Changes</h3>
            <p>
              We reserve the right to modify, suspend, or discontinue any part of our service at
              any time. We will make reasonable efforts to notify you of significant changes that
              may affect your use of the platform.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Updates to These Terms</h3>
            <p>
              We may update these Terms of Service from time to time. We will notify you of
              material changes by posting the updated terms on this page. Your continued use of
              the service after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-[#111] mb-2 text-base">Contact Us</h3>
            <p>
              If you have questions about these Terms of Service, please contact us at{" "}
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

"use client";

import { useState } from "react";

type FaqModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

const faqs = [
  {
    q: "What does Ore generate?",
    a: "Ore scans your site to build a living brand system, including colors, typography, logo lockups, and exportable assets.",
  },
  {
    q: "Do I need design files to start?",
    a: "No. Just provide your website URL and Ore will extract the brand patterns automatically.",
  },
  {
    q: "How are credits used?",
    a: "Each full brand generation consumes one credit. Credits reset monthly on paid plans.",
  },
  {
    q: "Can I export assets?",
    a: "Yes. You can export logos, palettes, and typography tokens for design and code handoff.",
  },
  {
    q: "Is there team access?",
    a: "Plus and higher plans support multi-seat access with shared brand systems.",
  },
];

export default function FaqModal({ id, open, onClose }: FaqModalProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      id={id}
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-200 ${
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
        className={`w-full max-w-3xl transform rounded-2xl bg-white/98 p-6 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${
          open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-center gap-4">
          <div>
            <h2
              id={`${id}-title`}
              className="font-playfair text-3xl font-medium text-[#000] justify-center items-center text-center"
            >
              FAQs
            </h2>
            <p className="font-archivo mt-1 text-sm text-[#4b4b4b]">
              Answers to common questions about Ore.
            </p>
          </div>
          
        </div>

        <div className="mt-6 divide-y divide-[#e9e9e9] border border-[#ededed] rounded-2xl bg-white">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="px-5 py-3">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-archivo text-base font-medium text-[#000]">
                    {item.q}
                  </span>
                  <span
                    className={`text-[#C68E17] transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-40 pt-2" : "max-h-0"
                  }`}
                >
                  <p className="font-archivo text-sm text-[#444]">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#C68E17]/40 bg-[#C68E17]/10 px-6 py-4 text-center font-archivo text-sm">
          <span>Still have questions? </span>
          <a href="#" className="font-medium text-[#C68E17]">
            Get in touch
          </a>
        </div>
      </div>
    </div>
  );
}


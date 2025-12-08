"use client";

type FeaturesModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

const features = [
  {
    title: "Website URL to Brand Kit Generation",
    desc: "Transform your website into a complete brand kit instantly.",
  },
  {
    title: "AI Chat for Brand Refinement",
    desc: "Refine and iterate on your brand with AI-powered suggestions.",
  },
  {
    title: "Figma Export & Logo Design",
    desc: "Export editable components to Figma and generate logo variations.",
  },
  {
    title: "Color Palette & Typography",
    desc: "Generate color palettes and create font pairings with type scales.",
  },
  {
    title: "Brand Guidelines & Social Assets",
    desc: "Get comprehensive brand guidelines and social media assets.",
  },
  {
    title: "Advanced Features",
    desc: "Seasonal brand refresh, competitor analysis, and merch mockups.",
  },
];

export default function FeaturesModal({
  id,
  open,
  onClose,
}: FeaturesModalProps) {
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
        className={`w-full max-w-4xl transform rounded-2xl bg-white/98 p-6 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${
          open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-center gap-4">
          <div>
            <h2
              id={`${id}-title`}
              className="font-playfair text-3xl font-medium text-[#000] justify-center items-center text-center"
            >
              Features
            </h2>
            <p className="font-archivo mt-1 text-sm text-[#4b4b4b]">
              What you get with Ore.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[#C68E17]/40 bg-white px-5 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.06)]"
            >
              <div className="font-archivo text-base font-semibold text-[#111]">
                {feature.title}
              </div>
              <p className="font-archivo mt-2 text-sm text-[#444]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


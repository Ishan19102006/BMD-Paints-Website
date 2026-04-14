import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const LIQUID_SLIDES = [
  `${import.meta.env.BASE_URL}liquid-epoxy.png`,
  `${import.meta.env.BASE_URL}liquid-qd.png`,
  `${import.meta.env.BASE_URL}liquid-pp.png`,
  `${import.meta.env.BASE_URL}liquid-enamel.png`,
  `${import.meta.env.BASE_URL}liquid-dtm.png`,
];

const LIQUID_PRODUCTS = {
  epoxy: {
    key: "epoxy",
    label: "Epoxy Paint",
    title: "Epoxy Paint",
    description:
      'Epoxy paint is a durable coating created through a chemical reaction between two primary components: an epoxy resin and a polyamine hardener. Unlike standard latex or oil paints that dry through evaporation, epoxy "cures." When these two parts are mixed, they form a cross-linked polymer structure that is incredibly tough, resistant to degradation, and strongly bonded to the substrate.',
    applications: ["Commercial Flooring", "Metal and Steel Protection", "Commercial Kitchens and Food Processing"],
  },
  qd: {
    key: "qd",
    label: "Quick Dry (QD) Paint",
    title: "Quick Dry (QD) Paint",
    description:
      'Quick dry paint is a broad category of coatings formulated with specialized resins or high-solvent content designed to reach a "tack-free" state and full cure significantly faster than standard paints. While traditional oil-based paints might take 24 hours to dry, quick-dry variants can often be handled within 15 to 30 minutes.',
    applications: ["Industrial Manufacturing", "Road Marking and Infrastructure", "Commercial Renovations", "Metal Fabrication & Priming"],
  },
  pp: {
    key: "pp",
    label: "Pure Polyester Paint",
    title: "Pure Polyester Paint",
    description:
      "Pure polyester paint — most commonly found in the form of Pure Polyester Powder Coating — is a high-performance finish known primarily for its exceptional weather resistance. While epoxy coatings are champions of chemical resistance, pure polyesters are the gold standard for items that live outdoors.",
    applications: ["Architectural Components", "Outdoor Furniture and Signage", "Automotive Accessories", "Agricultural and Construction Equipment"],
  },
  enamel: {
    key: "enamel",
    label: "Enamel Paint",
    title: "Enamel Paint",
    description:
      "Enamel paint is a broad term used to describe paints that dry to an especially hard, durable, and usually glossy finish. Historically, the term was reserved for oil-based paints, but modern technology has introduced water-based enamels that offer similar toughness with fewer fumes.",
    applications: ["Trim, Doors and Cabinetry", "Metal Surfaces and Machinery", "Automotive Appliances", "High-Traffic Flooring"],
  },
  dtm: {
    key: "dtm",
    label: "Direct to Metal Paint",
    title: "Direct to Metal (DTM) Paint",
    description:
      "Direct-to-Metal (DTM) paint is a specialized coating designed to be applied directly to a metal substrate without the need for a separate primer. Typically, painting metal is a two-step process (primer + topcoat), but DTM formulas combine these functions into a single product.",
    applications: ["Industrial Structures and Maintenance", "Commercial Metal Buildings", "Equipment and Machinery", "Ornamental Ironwork"],
  },
};

const PRODUCT_LIST = Object.values(LIQUID_PRODUCTS);

function VerticalFlipSlider({ current }: { current: number }) {
  return (
    <div
      className="w-full h-full"
      style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
    >
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ rotateX: -90, y: "20%", opacity: 0 }}
          animate={{ rotateX: 0, y: "0%", opacity: 1 }}
          exit={{ rotateX: 90, y: "-20%", opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "50% 50%", transformStyle: "preserve-3d" }}
          className="w-full h-full"
        >
          <img
            src={LIQUID_SLIDES[current]}
            alt={PRODUCT_LIST[current]?.label}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function LiquidPage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (active) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % LIQUID_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [active]);

  const handleButton = (key: string) => {
    const idx = PRODUCT_LIST.findIndex((p) => p.key === key);
    if (idx !== -1) setSlideIndex(idx);
    setActive((prev) => (prev === key ? null : key));
  };

  const info = active ? LIQUID_PRODUCTS[active as keyof typeof LIQUID_PRODUCTS] : null;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ── HERO — full background flip image ── */}
      <section
        id="liquid-hero"
        className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden"
      >
        {/* Full-page background flip image */}
        <div className="absolute inset-0 z-0">
          <VerticalFlipSlider current={slideIndex} />
        </div>

        {/* Dark gradient overlay for readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

        {/* LEFT — content + buttons */}
        <div className="relative z-20 w-full lg:w-[44%] flex flex-col justify-center px-10 lg:px-16 py-16">

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-white/70 mb-4 border border-white/30 px-3 py-1 rounded-full w-fit"
          >
            BMD Liquid Paint
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-display font-black text-white leading-tight mb-8"
          >
            Premium Liquid
            <br />
            <span className="text-white/70">Paint Solutions</span>
          </motion.h1>

          {/* 5 product buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 max-w-xs"
          >
            {PRODUCT_LIST.map((product, i) => (
              <motion.button
                key={product.key}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                onClick={() => handleButton(product.key)}
                className={`group flex items-center justify-between px-6 py-4 font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 ${
                  active === product.key
                    ? "bg-accent text-white border-2 border-accent"
                    : i % 2 === 0
                    ? "bg-black/70 text-white hover:bg-black/90 backdrop-blur-sm"
                    : "bg-white/90 text-black hover:bg-white border-2 border-white/50"
                }`}
              >
                <span className="text-base">{product.label}</span>
                <ChevronRight
                  className={`w-5 h-5 transition-transform ${
                    active === product.key ? "rotate-90" : "group-hover:translate-x-1"
                  }`}
                />
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Semi-transparent info overlay — right side only, same as EP/PP */}
        <AnimatePresence mode="wait">
          {info && (
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute top-4 bottom-4 right-4 z-30 rounded-2xl bg-gray-900/85 backdrop-blur-md flex flex-col justify-center p-8 lg:p-10"
              style={{ left: "44%" }}
            >
              {/* Close button */}
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="text-2xl lg:text-3xl font-display font-black text-white mb-4 leading-tight">
                {info.title}
              </h2>

              <p className="text-gray-300 text-sm lg:text-base leading-relaxed mb-6 max-w-2xl">
                {info.description}
              </p>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                  Applications
                </p>
                <div className="flex flex-wrap gap-2">
                  {info.applications.map((app) => (
                    <span
                      key={app}
                      className="px-3 py-1.5 bg-white/10 border border-white/20 text-white text-sm font-medium rounded-lg"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ── ENQUIRY FORM ── */}
      <EnquiryForm
        heading="Enquire About BMD Liquid Paint"
        subheading="Interested in our liquid paint range? Fill in your details and we'll be in touch."
      />
    </div>
  );
}

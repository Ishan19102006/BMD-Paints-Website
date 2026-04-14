import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const LIQUID_SLIDES = [
  `${import.meta.env.BASE_URL}liquid-epoxy.png`,
  `${import.meta.env.BASE_URL}liquid-qd.png`,
  `${import.meta.env.BASE_URL}liquid-pp.png`,
  `${import.meta.env.BASE_URL}liquid-enamel.png`,
  `${import.meta.env.BASE_URL}liquid-dtm.png`,
];

const LIQUID_PRODUCTS = [
  { key: "epoxy", label: "Epoxy Paint" },
  { key: "qd", label: "Quick Dry (QD) Paint" },
  { key: "pp", label: "Pure Polyester Paint" },
  { key: "enamel", label: "Enamel Paint" },
  { key: "dtm", label: "Direct to Metal Paint" },
];

function VerticalFlipSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % LIQUID_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="w-full h-full"
      style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
    >
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ rotateX: -90, y: "40%", opacity: 0 }}
          animate={{ rotateX: 0, y: "0%", opacity: 1 }}
          exit={{ rotateX: 90, y: "-40%", opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "50% 50%", transformStyle: "preserve-3d" }}
          className="w-full h-full"
        >
          <img
            src={LIQUID_SLIDES[current]}
            alt={LIQUID_PRODUCTS[current].label}
            className="w-full h-full object-cover rounded-2xl shadow-xl"
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function LiquidPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* ── HERO ── */}
      <section
        id="liquid-hero"
        className="min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row items-stretch"
      >
        {/* LEFT — content + 5 product buttons */}
        <div className="w-full lg:w-[42%] flex flex-col justify-center px-10 lg:px-16 py-16 bg-gray-100">

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 border border-gray-300 px-3 py-1 rounded-full w-fit"
          >
            BMD Liquid Paint
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-display font-black text-black leading-tight mb-8"
          >
            Premium Liquid
            <br />
            <span className="text-gray-700">Paint Solutions</span>
          </motion.h1>

          {/* 5 product buttons — same style as EP/PP */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 max-w-xs"
          >
            {LIQUID_PRODUCTS.map((product, i) => (
              <motion.button
                key={product.key}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                className={`group flex items-center justify-between px-6 py-4 font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 ${
                  i % 2 === 0
                    ? "bg-black text-white hover:bg-gray-900"
                    : "bg-white text-black border-2 border-gray-300 hover:border-black hover:bg-gray-50"
                }`}
              >
                <span className="text-base">{product.label}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — vertical flip image slider */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full lg:w-[58%] bg-gray-200 flex items-center justify-center py-6 lg:py-6 px-4 lg:px-6 min-h-[400px] lg:min-h-0 overflow-hidden"
        >
          <div className="w-full" style={{ height: "70vh" }}>
            <VerticalFlipSlider />
          </div>
        </motion.div>
      </section>

      {/* ── ENQUIRY FORM ── */}
      <EnquiryForm
        heading="Enquire About BMD Liquid Paint"
        subheading="Interested in our liquid paint range? Fill in your details and we'll be in touch."
      />
    </div>
  );
}

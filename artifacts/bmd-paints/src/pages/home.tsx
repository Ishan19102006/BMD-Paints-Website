import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Star, TrendingUp, ChevronRight } from "lucide-react";
import { useApp } from "@/hooks/use-app";
import { EnquiryForm } from "@/components/enquiry-form";

export function Home() {
  const unlockNav = useApp((state) => state.unlockNav);
  const [, navigate] = useLocation();

  const handleBMDPowder = () => {
    unlockNav();
    navigate("/products");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-100">

        {/* Animated video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={`${import.meta.env.BASE_URL}home-bg.mp4`}
        />

        {/* Light overlay so text stays legible over animation */}
        <div className="absolute inset-0 bg-gray-100/65 pointer-events-none" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-black/8 text-black/60 border border-black/15 text-xs font-black tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              India's Premier Powder Coating
            </span>
          </motion.div>

          {/* Main headline — black */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.8rem,8vw,6.5rem)] font-display font-black text-black leading-[1.05] tracking-tight mb-4"
          >
            BMD POWDER PAINTS
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[clamp(1rem,2.5vw,1.25rem)] text-black/70 mb-14 max-w-2xl mx-auto font-bold leading-relaxed tracking-wide"
          >
            One Solution for all types of Powder and Industrial paints
          </motion.p>

          {/* CTA Buttons — styled like EP / PP */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-10"
          >
            {/* BMD Powder — black solid (like Epoxy Polyster) */}
            <button
              onClick={handleBMDPowder}
              className="group inline-flex items-center justify-center gap-4 px-10 py-5 w-full sm:w-[17rem] bg-black text-white font-black rounded-xl hover:bg-gray-900 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 text-xl whitespace-nowrap"
            >
              <span>BMD Powder</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </button>

            {/* BMD Liquid Paint — white outline (like Pure Polyster) */}
            <Link
              href="/liquid"
              className="group inline-flex items-center justify-center gap-4 px-10 py-5 w-full sm:w-[17rem] bg-white text-black font-black rounded-xl border-2 border-gray-300 hover:border-black hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 text-xl whitespace-nowrap"
            >
              <span>BMD Liquid Paint</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-black/40 text-xs font-medium tracking-wide uppercase"
          >
            <span className="flex items-center gap-1.5">
              <Star className="w-3 h-3 text-yellow-500/70 fill-yellow-500/70" /> ISO 9001 Certified
            </span>
            <span className="w-px h-4 bg-black/15" />
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3 text-green-600/70" /> 10,000+ Projects Coated
            </span>
          </motion.div>
        </motion.div>

      </section>

      {/* Enquiry form */}
      <EnquiryForm
        heading="Send Us an Enquiry"
        subheading="Interested in our powder coatings? Fill in your details and we'll be in touch."
      />
    </div>
  );
}

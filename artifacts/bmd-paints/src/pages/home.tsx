import { motion, useScroll, useTransform } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, Star, Award, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { useApp } from "@/hooks/use-app";

function FloatingParticle({ color, index }: { color: string; index: number }) {
  const randomX = (Math.random() - 0.5) * 200;
  const randomY = -(Math.random() * 600 + 200);
  const randomDelay = Math.random() * 5;
  const randomDuration = 8 + Math.random() * 8;
  const size = 8 + Math.random() * 20;

  return (
    <motion.div
      className="absolute rounded-full opacity-0 pointer-events-none"
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        left: `${10 + (index % 10) * 9}%`,
        bottom: "-10%",
        filter: "blur(1px)",
      }}
      animate={{
        y: randomY,
        x: randomX,
        opacity: [0, 0.6, 0],
        scale: [0.5, 1.2, 0.3],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

const PARTICLE_COLORS = [
  "#CC0605", "#1A4B8C", "#F9A800", "#317F43",
  "#A5A5A5", "#CB2821", "#3983B1", "#E88C00"
];

export function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const unlockNav = useApp((state) => state.unlockNav);
  const [, navigate] = useLocation();

  const handleBMDPowder = () => {
    unlockNav();
    navigate("/colors");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0D0F1A]"
      >
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={`${import.meta.env.BASE_URL}hero-bg.mp4`}
        />
        {/* Dark overlay to keep text legible */}
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />

        {/* Floating color particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {PARTICLE_COLORS.flatMap((color, ci) =>
            Array.from({ length: 4 }, (_, i) => (
              <FloatingParticle key={`${ci}-${i}`} color={color} index={ci * 4 + i} />
            ))
          )}
        </div>

        {/* Radial grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Hero Content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/8 text-white/70 border border-white/15 text-xs font-semibold tracking-widest uppercase backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              India's Premier Powder Coating
            </span>
          </motion.div>

          {/* Main headline — golden gradient matching logo */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.8rem,8vw,6.5rem)] font-display font-black text-transparent bg-clip-text leading-[1.05] tracking-tight mb-4"
            style={{
              backgroundImage: "linear-gradient(135deg, #7B5C00 0%, #D4A017 25%, #F5D060 50%, #D4A017 75%, #7B5C00 100%)",
            }}
          >
            BMD POWDER PAINTS
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[clamp(1rem,2.5vw,1.25rem)] text-white/80 mb-12 max-w-2xl mx-auto font-black leading-relaxed tracking-wide"
          >
            One Solution for all types of Powder and Industrial paints
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* BMD Powder — unlocks nav and navigates */}
            <button
              onClick={handleBMDPowder}
              className="group relative h-14 px-10 bg-accent text-white font-bold flex items-center justify-center rounded-lg overflow-hidden w-full sm:w-auto text-base shadow-[0_0_30px_rgba(204,6,5,0.4)] hover:shadow-[0_0_50px_rgba(204,6,5,0.6)] transition-shadow duration-300"
            >
              <span className="relative z-10">BMD Powder</span>
              <motion.div
                className="absolute inset-0 bg-red-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>

            <Link
              href="/try"
              className="group h-14 px-10 bg-white/8 backdrop-blur-lg text-white border border-white/20 font-bold flex items-center justify-center rounded-lg hover:bg-white/15 hover:border-white/35 transition-all duration-300 w-full sm:w-auto text-base gap-2"
            >
              BMD Liquid Paint
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-white/35 text-xs font-medium tracking-wide uppercase"
          >
            <span className="flex items-center gap-1.5"><Star className="w-3 h-3 text-yellow-400/70 fill-yellow-400/70" /> ISO 9001 Certified</span>
            <span className="w-px h-4 bg-white/15" />
            <span className="flex items-center gap-1.5"><Award className="w-3 h-3 text-accent/70" /> 20+ Years Excellence</span>
            <span className="w-px h-4 bg-white/15" />
            <span className="flex items-center gap-1.5"><TrendingUp className="w-3 h-3 text-green-400/70" /> 10,000+ Projects Coated</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </section>
    </div>
  );
}

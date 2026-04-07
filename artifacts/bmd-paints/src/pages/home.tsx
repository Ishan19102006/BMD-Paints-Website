import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Award, TrendingUp } from "lucide-react";
import { useRef, useEffect, useState } from "react";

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

  const colorWords = ["Durability.", "Precision.", "Brilliance.", "Strength."];
  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setWordIndex(i => (i + 1) % colorWords.length), 2500);
    return () => clearInterval(interval);
  }, []);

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

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.8rem,8vw,6.5rem)] font-display font-black text-white leading-[1.05] tracking-tight mb-4"
          >
            Engineered for
          </motion.h1>

          {/* Animated cycling word */}
          <div className="h-[clamp(3rem,9vw,7rem)] flex items-center justify-center mb-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ y: 60, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -60, opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.8rem,9vw,7rem)] font-display font-black text-transparent bg-clip-text leading-[1.05]"
                style={{
                  backgroundImage: "linear-gradient(135deg, #CC0605 0%, #FF4B4B 50%, #FF8080 100%)",
                }}
              >
                {colorWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[clamp(1rem,2.5vw,1.25rem)] text-white/80 mb-12 max-w-2xl mx-auto font-black leading-relaxed tracking-wide"
          >
            By BMD
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/colors"
              data-testid="button-explore-colors"
              className="group relative h-14 px-10 bg-accent text-white font-bold flex items-center justify-center rounded-lg overflow-hidden w-full sm:w-auto text-base shadow-[0_0_30px_rgba(204,6,5,0.4)] hover:shadow-[0_0_50px_rgba(204,6,5,0.6)] transition-shadow duration-300"
            >
              <span className="relative z-10">Explore Colors</span>
              <motion.div
                className="absolute inset-0 bg-red-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Link>

            <Link
              href="/try"
              data-testid="button-try-visualizer"
              className="group h-14 px-10 bg-white/8 backdrop-blur-lg text-white border border-white/20 font-bold flex items-center justify-center rounded-lg hover:bg-white/15 hover:border-white/35 transition-all duration-300 w-full sm:w-auto text-base gap-2"
            >
              Try On Visualizer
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

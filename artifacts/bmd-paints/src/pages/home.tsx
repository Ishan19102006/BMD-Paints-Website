import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Zap, Palette, ChevronRight, CheckCircle2, Star, Award, TrendingUp } from "lucide-react";
import { RAL_COLORS } from "@/lib/colors";
import { useRef, useEffect, useState } from "react";

const FEATURED_COLORS = [
  "RAL 3020",
  "RAL 5010",
  "RAL 1004",
  "RAL 6005",
  "RAL 9005",
  "RAL 7016",
];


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

          {/* CTA Buttons — always visible, not hidden by scroll */}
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


      {/* ── COLOR SHOWCASE BAND ── */}
      <div className="relative h-3 overflow-hidden">
        <motion.div
          className="flex h-full"
          animate={{ x: [0, -2000] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {[...RAL_COLORS, ...RAL_COLORS].map((c, i) => (
            <div key={i} className="flex-shrink-0 h-full" style={{ width: 24, backgroundColor: c.hex }} />
          ))}
        </motion.div>
      </div>

      {/* ── WHY BMD ── */}
      <section className="py-32 bg-[#F7F8FA] relative overflow-hidden">
        <div className="absolute -right-40 -top-40 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-accent text-xs font-bold tracking-widest uppercase mb-4 block">Why Choose BMD</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6 leading-tight">
              The Science of Perfect Protection
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our powder coatings aren't just paint. They are molecular armor engineered to bond with metal — resisting corrosion, UV rays, and extreme industrial wear.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Maximum Durability",
                desc: "Resistant to chipping, scratching, and fading. Engineered to withstand harsh industrial environments for 15+ years.",
                color: "from-red-500 to-red-700",
                bg: "bg-red-50",
              },
              {
                icon: Palette,
                title: "Vibrant Consistency",
                desc: "Exact RAL matching across every batch — your brand colors stay perfectly consistent from the first coat to the last.",
                color: "from-blue-500 to-blue-700",
                bg: "bg-blue-50",
              },
              {
                icon: Zap,
                title: "Eco-Friendly Process",
                desc: "Zero VOCs, no harmful solvents. Nearly 100% of overspray is recyclable. Responsible chemistry for a better future.",
                color: "from-green-500 to-green-700",
                bg: "bg-green-50",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(204,6,5,0.04), transparent 70%)" }}
                />
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br ${feature.color}`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>

                <div className="mt-6 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-500 ease-out" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED COLORS ── */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 mb-14 flex justify-between items-end">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-xs font-bold tracking-widest uppercase mb-3 block">Signature Collection</span>
            <h2 className="text-3xl md:text-5xl font-display font-black mb-3">Colors That Command.</h2>
            <p className="text-white/50 max-w-md text-sm leading-relaxed">
              Our most requested RAL shades, formulated for striking presence and unmatched longevity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link
              href="/colors"
              className="hidden md:flex items-center gap-2 text-sm text-accent hover:text-white transition-colors font-bold border border-accent/30 hover:border-white/30 px-5 py-2.5 rounded-full"
            >
              View All 2500+ Colors <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="flex gap-5 px-4 overflow-x-auto pb-6 snap-x" style={{ scrollbarWidth: "none" }}>
          {RAL_COLORS.filter(c => FEATURED_COLORS.includes(c.ral)).map((color, i) => (
            <motion.div
              key={color.ral}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-[260px] md:min-w-[320px] snap-start flex-shrink-0 group cursor-pointer"
            >
              <Link href={`/try?color=${encodeURIComponent(color.ral)}`}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="h-56 rounded-2xl mb-4 relative overflow-hidden shadow-2xl"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-5"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="text-white font-semibold text-sm flex items-center gap-2">
                      Try this color <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                  <div className="absolute top-4 right-4 px-2.5 py-1 bg-black/30 backdrop-blur-sm rounded-md text-white/80 text-[10px] font-mono">
                    {color.hex.toUpperCase()}
                  </div>
                </motion.div>
                <div>
                  <h3 className="font-display font-bold text-lg">{color.name}</h3>
                  <p className="text-white/40 text-sm">{color.ral}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FINISHES ── */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-accent text-xs font-bold tracking-widest uppercase mb-4 block">Our Products</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6 leading-tight">
              Finishes for Every Application
            </h2>
            <p className="text-muted-foreground text-lg">
              From architectural facades to automotive parts — the precise chemical formulation for your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Smooth Matte Finish",
                desc: "A sophisticated, low-reflection surface perfect for modern architectural elements and interior fixtures.",
                tag: "Architectural",
                features: ["Superior adhesion", "Uniform thickness", "UV stabilised"],
                accent: "#1A4B8C",
              },
              {
                title: "High Gloss Finish",
                desc: "Mirror-like brilliance with exceptional depth and clarity. Ideal for automotive components and machinery.",
                tag: "Automotive",
                features: ["Mirror-like depth", "Chemical resistant", "Excellent edge coverage"],
                accent: "#CC0605",
              },
            ].map((prod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                whileHover={{ y: -4 }}
                className="bg-[#F7F8FA] p-8 md:p-12 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 text-white"
                    style={{ backgroundColor: prod.accent }}
                  >
                    {prod.tag}
                  </span>
                  <h3 className="text-2xl font-display font-black text-primary mb-4">{prod.title}</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">{prod.desc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {prod.features.map((feat, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.08 + i * 0.1 + 0.3 }}
                        className="flex items-center gap-3 text-sm font-medium text-primary/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> {feat}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/colors"
                  className="inline-flex items-center gap-2 font-bold text-sm group-hover:gap-3 transition-all duration-200"
                  style={{ color: prod.accent }}
                >
                  Explore Colors <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS SECTION ── */}
      <section className="py-32 bg-[#0D0F1A] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(204,6,5,0.08), transparent)" }}
        />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-20"
          >
            <span className="text-accent text-xs font-bold tracking-widest uppercase mb-4 block">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-display font-black leading-tight">
              From Resin to Flawless Finish
            </h2>
          </motion.div>

          <div className="flex flex-col md:flex-row items-start gap-0 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Color Formulation", desc: "Raw pigments are precision-blended to exact RAL specifications in our ISO lab." },
              { step: "02", title: "Electrostatic Cure", desc: "Powder is electrostatically charged and applied, then cured at 200°C for a perfect bond." },
              { step: "03", title: "Quality Assurance", desc: "Every batch passes adhesion, gloss, and UV resistance testing before dispatch." },
              { step: "04", title: "Delivered to You", desc: "Shipped in sealed containers to maintain freshness and ensure consistent application." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex-1 relative flex flex-col items-center text-center px-4"
              >
                <div className="w-14 h-14 rounded-full border-2 border-accent/40 flex items-center justify-center mb-5 font-mono text-accent font-bold text-sm relative z-10 bg-[#0D0F1A]">
                  {step.step}
                </div>
                {i < 3 && (
                  <motion.div
                    className="hidden md:block absolute top-7 left-[calc(50%+2rem)] right-0 h-px bg-gradient-to-r from-accent/40 to-accent/10"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.3, duration: 0.5 }}
                    style={{ transformOrigin: "left" }}
                  />
                )}
                <h4 className="font-display font-bold text-base mb-2">{step.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 bg-accent relative overflow-hidden">
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity }}
          style={{
            backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.15), transparent 50%), radial-gradient(circle at 80% 30%, rgba(0,0,0,0.2), transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-6 max-w-3xl mx-auto leading-tight"
          >
            Transform Your Metalwork Today.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg mb-10 max-w-xl mx-auto"
          >
            2,500+ RAL colors. Zero compromise on quality. Ready to coat your next project?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              href="/colors"
              className="h-14 px-10 bg-white text-accent font-black flex items-center justify-center rounded-lg hover:bg-white/90 transition-colors text-base shadow-xl"
            >
              Explore All Colors
            </Link>
            <Link
              href="/try"
              className="h-14 px-10 bg-transparent text-white border-2 border-white/40 font-bold flex items-center justify-center rounded-lg hover:bg-white/10 hover:border-white/60 transition-all text-base"
            >
              Try the Visualizer
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

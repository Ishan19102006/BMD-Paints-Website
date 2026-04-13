import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";

const SLIDES = [
  `${import.meta.env.BASE_URL}hero-slide-1.webp`,
  `${import.meta.env.BASE_URL}hero-slide-2.png`,
  `${import.meta.env.BASE_URL}hero-slide-3.png`,
  `${import.meta.env.BASE_URL}hero-slide-4.png`,
  `${import.meta.env.BASE_URL}hero-slide-5.png`,
];

function ImageSlider() {
  const duplicated = [...SLIDES, ...SLIDES];

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl">
      <motion.div
        className="flex h-full gap-4"
        style={{ width: `${duplicated.length * 360}px` }}
        animate={{ x: [`0px`, `-${SLIDES.length * 360}px`] }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {duplicated.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[340px] h-full rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={src}
              alt={`BMD Powder Coating ${(i % SLIDES.length) + 1}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero section */}
      <section className="min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row items-stretch">

        {/* LEFT — content */}
        <div className="w-full lg:w-[42%] flex flex-col justify-center px-10 lg:px-16 py-16 bg-gray-100">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 border border-gray-300 px-3 py-1 rounded-full w-fit"
          >
            BMD Powder Coating
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-display font-black text-black leading-tight mb-4"
          >
            Premium Powder
            <br />
            <span className="text-gray-700">Coating Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-base leading-relaxed mb-10 max-w-md"
          >
            Industry-leading powder coatings engineered for superior adhesion,
            UV resistance, and durability. Trusted by manufacturers across India
            for 20+ years.
          </motion.p>

          {/* Product type buttons — vertical stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-4 max-w-xs"
          >
            <Link
              href="/colors"
              className="group flex items-center justify-between px-6 py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5"
            >
              <span className="text-base">Epoxy Polyster (EP)</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/colors"
              className="group flex items-center justify-between px-6 py-4 bg-white text-black font-bold rounded-xl border-2 border-gray-300 hover:border-black hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-base">Pure Polyster (PP)</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-8 text-black"
          >
            <div>
              <p className="text-2xl font-black">20+</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Years Experience</p>
            </div>
            <div className="w-px h-10 bg-gray-300" />
            <div>
              <p className="text-2xl font-black">500+</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">RAL Colors</p>
            </div>
            <div className="w-px h-10 bg-gray-300" />
            <div>
              <p className="text-2xl font-black">ISO</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">9001 Certified</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — sliding images */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full lg:w-[58%] bg-gray-200 flex items-center py-10 lg:py-0 px-4 lg:px-8 min-h-[400px] lg:min-h-0"
        >
          <ImageSlider />
        </motion.div>
      </section>

      {/* Product info strip */}
      <section className="bg-black text-white py-6 px-10">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-8 text-sm font-medium">
          <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent rounded-full" />Epoxy Polyster (EP) — Indoor &amp; Outdoor Durability</span>
          <span className="w-px h-4 bg-white/20 hidden md:block" />
          <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent rounded-full" />Pure Polyster (PP) — Superior UV &amp; Weather Resistance</span>
          <span className="w-px h-4 bg-white/20 hidden md:block" />
          <Link href="/colors" className="flex items-center gap-1 text-accent font-bold hover:underline">
            Browse All Colors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

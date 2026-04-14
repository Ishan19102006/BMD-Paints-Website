import { motion } from "framer-motion";
import { Factory, Award, Globe, Shield, Mail, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const SLIDES = [
  `${import.meta.env.BASE_URL}hero-slide-1.webp`,
  `${import.meta.env.BASE_URL}hero-slide-2.png`,
  `${import.meta.env.BASE_URL}hero-slide-3.png`,
  `${import.meta.env.BASE_URL}hero-slide-4.png`,
  `${import.meta.env.BASE_URL}hero-slide-5.png`,
];

const BMD_EMAILS = [
  { dept: "General Info", email: "info@bmdpowderpaints.com" },
  { dept: "Sales", email: "sales@bmdpowderpaints.com" },
  { dept: "Orders", email: "orders@bmdpowderpaints.com" },
  { dept: "Customer Support", email: "support@bmdpowderpaints.com" },
  { dept: "Quality Assurance", email: "quality@bmdpowderpaints.com" },
  { dept: "Accounts & Finance", email: "accounts@bmdpowderpaints.com" },
  { dept: "Human Resources", email: "hr@bmdpowderpaints.com" },
];

function ImageSlider() {
  const duplicated = [...SLIDES, ...SLIDES];
  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl">
      <motion.div
        className="flex h-full gap-4"
        style={{ width: `${duplicated.length * 360}px` }}
        animate={{ x: [`0px`, `-${SLIDES.length * 360}px`] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {duplicated.map((src, i) => (
          <div key={i} className="flex-shrink-0 w-[340px] h-full rounded-xl overflow-hidden shadow-lg">
            <img
              src={src}
              alt={`BMD Liquid Paint ${(i % SLIDES.length) + 1}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function LiquidPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* ── HERO — same layout as BMD Powder products page ── */}
      <section id="liquid-hero" className="min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row items-stretch">

        {/* LEFT — content */}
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
            className="text-4xl lg:text-5xl font-display font-black text-black leading-tight mb-4"
          >
            Premium Liquid
            <br />
            <span className="text-gray-700">Paint Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-base leading-relaxed mb-10 max-w-md"
          >
            High-performance liquid paints engineered for superior coverage,
            smooth finish, and long-lasting durability. Trusted by manufacturers
            and applicators across India for decades.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-8 text-black"
          >
            <div>
              <p className="text-2xl font-black">20+</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Years Experience</p>
            </div>
            <div className="w-px h-10 bg-gray-300" />
            <div>
              <p className="text-2xl font-black">Pan-India</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Distribution</p>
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

      {/* ── ABOUT US — exact copy ── */}

      {/* Hero Section */}
      <section id="liquid-about" className="relative h-[55vh] flex items-center bg-gray-100 overflow-hidden border-t border-b border-gray-200">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-block text-xs font-black tracking-widest uppercase text-gray-500 border border-gray-300 px-3 py-1 rounded-full mb-5"
            >
              About BMD Liquid Paint
            </motion.span>
            <h2 className="text-4xl lg:text-5xl font-display font-black text-black leading-tight mb-6">
              The Art of Industrial
              <br />
              Protection.
            </h2>
            <p className="text-xl text-gray-600 font-medium leading-relaxed">
              BMD Liquid Paint has revolutionized the Indian coating industry through relentless innovation and an unwavering commitment to quality and color perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-2">Our Mission</h2>
                <h3 className="text-3xl font-display font-black text-black mb-4">Protecting what matters, beautifully.</h3>
                <p className="text-gray-600 leading-relaxed">
                  We believe that industrial strength shouldn't mean compromising on aesthetics. Our mission is to provide manufacturers, architects, and creators with coatings that withstand the harshest environments while delivering vibrant, flawless finishes.
                </p>
              </div>
              <div>
                <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-2">Manufacturing Excellence</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our state-of-the-art facility in Nashik, Maharashtra produces premium liquid coatings daily. Equipped with automated production lines and a highly specialized R&D lab, we ensure every batch meets international quality standards.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Factory, label: "10 MT", sub: "Daily Capacity" },
                { icon: Globe, label: "MEA", sub: "Middle East & Asia Distribution" },
                { icon: Award, label: "ISO 9001", sub: "Certified" },
                { icon: Shield, label: "9999+", sub: "Formulations" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center text-center"
                >
                  <stat.icon className="w-10 h-10 text-accent mb-4" />
                  <div className="text-2xl font-black text-black">{stat.label}</div>
                  <div className="text-sm text-gray-500 font-medium mt-1">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs font-black tracking-widest uppercase text-gray-500 border border-gray-300 px-3 py-1 rounded-full mb-4">
              Find Us
            </span>
            <h2 className="text-4xl font-display font-black text-black">Our Location & Contact</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* LEFT — Map */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-lg border border-gray-200"
            >
              <iframe
                title="BMD Location"
                src="https://www.google.com/maps?q=G-64,+Ambad+MIDC,+Nashik+422010,+Maharashtra,+India&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="bg-white px-5 py-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-black text-black text-sm">BMD Liquid Paint</p>
                  <p className="text-gray-500 text-sm">G-64, Ambad, MIDC, Nashik – 422010, Maharashtra, India</p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT — Email list */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-50 rounded-2xl border border-gray-200 p-8"
            >
              <h3 className="text-2xl font-black text-black mb-2">Email Us</h3>
              <p className="text-gray-500 text-sm mb-7">Reach the right team directly — our departments are here to help.</p>
              <div className="space-y-4">
                {BMD_EMAILS.map(({ dept, email }) => (
                  <div key={email} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-black transition-colors group">
                    <div className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg group-hover:bg-black transition-colors flex-shrink-0">
                      <Mail className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{dept}</p>
                      <a
                        href={`mailto:${email}`}
                        className="text-sm font-bold text-black hover:text-accent transition-colors truncate block"
                      >
                        {email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Committed to Quality */}
      <section className="py-20 bg-gray-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-black mb-6">Committed to Quality</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Every batch of BMD Liquid Paint undergoes rigorous testing for coverage, adhesion, weather resistance, and UV weathering. We don't just sell paint; we sell peace of mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enquiry form */}
      <EnquiryForm
        heading="Enquire About BMD Liquid Paint"
        subheading="Interested in our liquid paint range? Fill in your details and we'll be in touch."
      />
    </div>
  );
}

import { motion } from "framer-motion";
import { Factory, Award, Globe, Shield, Mail, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const BMD_EMAILS = [
  { dept: "General Info", email: "info@bmdpowderpaints.com" },
  { dept: "Sales", email: "sales@bmdpowderpaints.com" },
  { dept: "Orders", email: "orders@bmdpowderpaints.com" },
  { dept: "Customer Support", email: "support@bmdpowderpaints.com" },
  { dept: "Quality Assurance", email: "quality@bmdpowderpaints.com" },
  { dept: "Accounts & Finance", email: "accounts@bmdpowderpaints.com" },
  { dept: "Human Resources", email: "hr@bmdpowderpaints.com" },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <section className="relative h-[55vh] flex items-center bg-gray-100 overflow-hidden border-b border-gray-200">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-block text-xs font-black tracking-widest uppercase text-gray-500 border border-gray-300 px-3 py-1 rounded-full mb-5"
            >
              About BMD Powder Paints
            </motion.span>
            <h1 className="text-4xl lg:text-5xl font-display font-black text-black leading-tight mb-6">
              The Art of Industrial
              <br />
              Protection.
            </h1>
            <p className="text-xl text-gray-600 font-medium leading-relaxed">
              BMD Powder Paints has revolutionized the Indian metal coating industry through relentless chemical innovation and an unwavering commitment to color perfection.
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
                  Our state-of-the-art facility in Nashik, Maharashtra produces premium powder coatings daily. Equipped with automated extrusion lines and a highly specialized R&D lab, we ensure every batch meets international quality standards.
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

      {/* Location & Contact Section — replaces Our Journey */}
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
                title="BMD Powder Paints Location"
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
                  <p className="font-black text-black text-sm">BMD Powder Paints</p>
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

      {/* Corporate Presentation PDF */}
      <section className="py-20 bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="inline-block text-xs font-black tracking-widest uppercase text-gray-500 border border-gray-300 px-3 py-1 rounded-full mb-4">
              Company Profile
            </span>
            <h2 className="text-4xl font-display font-black text-black mb-3">Corporate Presentation</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              Learn more about BMD Powder Paints — our vision, mission, product portfolio, and why leading manufacturers trust us.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            {/* PDF Embed */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-white">
              <iframe
                src={`${import.meta.env.BASE_URL}BMD_Corporate_Presentation.pdf`}
                width="100%"
                height="600"
                style={{ border: 0 }}
                title="BMD Corporate Presentation"
              />
            </div>

            {/* Download button */}
            <div className="mt-6 flex justify-center">
              <a
                href={`${import.meta.env.BASE_URL}BMD_Corporate_Presentation.pdf`}
                download="BMD_Corporate_Presentation.pdf"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Presentation
              </a>
            </div>
          </motion.div>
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
              Every batch of BMD Powder Paint undergoes rigorous testing for impact resistance, cross-hatch adhesion, salt-spray corrosion, and UV weathering. We don't just sell paint; we sell peace of mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enquiry form */}
      <EnquiryForm
        heading="Get In Touch With Us"
        subheading="Have questions or want to partner with BMD? We'd love to hear from you."
      />
    </div>
  );
}

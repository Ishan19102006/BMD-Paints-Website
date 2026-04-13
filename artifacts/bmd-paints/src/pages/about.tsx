import { motion } from "framer-motion";
import { Factory, Award, Globe, Shield } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              The Art of <span className="text-accent">Industrial</span> Protection.
            </h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              Founded in 2005, BMD Powder Paints has revolutionized the Indian metal coating industry through relentless chemical innovation and an unwavering commitment to color perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Our Mission</h2>
              <h3 className="text-3xl font-display font-bold text-primary mb-4">Protecting what matters, beautifully.</h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe that industrial strength shouldn't mean compromising on aesthetics. Our mission is to provide manufacturers, architects, and creators with coatings that withstand the harshest environments while delivering vibrant, flawless finishes.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Manufacturing Excellence</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our state-of-the-art facility in Maharashtra produces over 5,000 metric tons of powder annually. Equipped with automated extrusion lines and a highly specialized R&D lab, we ensure every batch meets international quality standards.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Factory, label: "5,000 MT", sub: "Annual Capacity" },
              { icon: Globe, label: "Pan-India", sub: "Distribution" },
              { icon: Award, label: "ISO 9001", sub: "Certified" },
              { icon: Shield, label: "1000+", sub: "Formulations" },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-border flex flex-col items-center text-center">
                <stat.icon className="w-10 h-10 text-accent mb-4" />
                <div className="text-2xl font-bold text-primary">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-display font-bold text-primary text-center mb-16">Our Journey</h2>
          
          <div className="space-y-12">
            {[
              { year: "2005", title: "Inception", desc: "Founded with a single production line focusing on standard epoxy powders for local industries." },
              { year: "2012", title: "The Color Revolution", desc: "Expanded our palette to cover the complete RAL catalog, introducing specialized architectural polyesters." },
              { year: "2018", title: "Facility Expansion", desc: "Opened our 100,000 sq ft fully automated facility, quadrupling production capacity and launching the R&D center." },
              { year: "2024", title: "Sustainable Future", desc: "Achieved zero-waste manufacturing certification and launched our new line of ultra-low bake eco-powders." },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 md:gap-12"
              >
                <div className="w-24 flex-shrink-0 text-right">
                  <span className="text-2xl font-display font-bold text-accent">{item.year}</span>
                </div>
                <div className="relative pb-12 border-l-2 border-muted pl-8 md:pl-12 last:border-0 last:pb-0">
                  <div className="absolute top-2 -left-[9px] w-4 h-4 rounded-full bg-primary ring-4 ring-white" />
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Committed to Quality</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Every batch of BMD Powder Paint undergoes rigorous testing for impact resistance, cross-hatch adhesion, salt-spray corrosion, and UV weathering. We don't just sell paint; we sell peace of mind.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 border border-white/20 rounded font-semibold tracking-wider">QUALICOAT Approved</span>
            <span className="px-4 py-2 border border-white/20 rounded font-semibold tracking-wider">RoHS Compliant</span>
            <span className="px-4 py-2 border border-white/20 rounded font-semibold tracking-wider">ISO 14001</span>
          </div>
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

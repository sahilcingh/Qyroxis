import { motion } from "framer-motion";
import { Shield, Target, Layers, Lock, Handshake } from "lucide-react";

const points = [
  { label: "Precision Engineering Mindset", icon: Target },
  { label: "Business-Aligned Architecture", icon: Layers },
  { label: "Scalable Infrastructure", icon: Layers },
  { label: "Security-First Design", icon: Shield },
  { label: "Long-Term Strategic Partnership", icon: Handshake },
];

const WhySection = () => {
  return (
    <section className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-top" />
      <div className="absolute inset-0 noise-overlay" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.02em] mb-5">
            Built for Structure. Designed for Scale.
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-20 h-px bg-primary mx-auto origin-center"
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {points.map((point, i) => (
            <motion.div
              key={point.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 py-3 px-4 rounded-lg hover:bg-surface-elevated transition-colors duration-300 group cursor-default"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <point.icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <span className="text-foreground font-medium text-[15px]">{point.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;

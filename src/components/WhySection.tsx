import { motion } from "framer-motion";

const points = [
  "Precision Engineering Mindset",
  "Business-Aligned Architecture",
  "Scalable Infrastructure",
  "Security-First Design",
  "Long-Term Strategic Partnership",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-5 max-w-2xl mx-auto">
          {points.map((point, i) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-center gap-4 py-2"
            >
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-primary/60" />
              <span className="text-foreground font-medium text-[15px]">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;

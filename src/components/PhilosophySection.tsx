import { motion } from "framer-motion";

const PhilosophySection = () => {
  return (
    <section className="relative py-36 px-6 bg-gradient-section noise-overlay overflow-hidden">
      {/* Subtle accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px glow-line" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-3xl md:text-4xl lg:text-[3.2rem] font-extrabold leading-[1.15] tracking-[-0.02em] mb-10"
        >
          Software Should Fit Your Business —
          <br />
          Not the Other Way Around.
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-20 h-px bg-primary mx-auto mb-10 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto"
        >
          Modern enterprises suffer from fragmented tools and rigid platforms. Qyroxis engineers structured, high-performance systems tailored to your operational architecture, ensuring long-term clarity, control, and scalability.
        </motion.p>
      </div>
    </section>
  );
};

export default PhilosophySection;

import { motion } from "framer-motion";

const VisualStatement = () => {
  return (
    <section className="relative py-40 px-6 overflow-hidden">
      {/* Radial glow behind text */}
      <div className="absolute inset-0 bg-gradient-radial-accent" />

      {/* Top and bottom glow lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-px glow-line" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-px glow-line" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[1.1]"
        >
          <span className="bg-gradient-to-r from-heading via-heading to-muted-foreground bg-clip-text text-transparent">
            Structure Creates
          </span>
          <br />
          <span className="bg-gradient-to-r from-primary via-accent-glow to-primary bg-clip-text text-transparent">
            Advantage.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 text-muted-foreground text-base max-w-lg mx-auto"
        >
          Intelligence is only powerful when it's engineered with precision and purpose.
        </motion.p>
      </div>
    </section>
  );
};

export default VisualStatement;

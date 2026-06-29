import { motion } from "framer-motion";
import AnimatedGrid from "./AnimatedGrid";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <AnimatedGrid />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-radial-top" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-10"
        >
          <span className="inline-block text-[11px] font-semibold tracking-[0.35em] uppercase text-muted-foreground border border-border/60 px-6 py-2.5 rounded-full bg-surface/50 backdrop-blur-sm">
            Strategic Technology Engineering
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-[-0.03em] mb-8"
        >
          Engineering Intelligent
          <br />
          <span className="bg-gradient-to-r from-heading via-primary to-accent-glow bg-clip-text text-transparent">
            Business Architecture.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-14 leading-relaxed"
        >
          We build custom mobile apps, backend systems, and AI automation for founders who've outgrown generic software. Every system is designed around how your business actually runs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center px-9 py-4 text-sm font-semibold tracking-wide bg-primary text-primary-foreground rounded-full overflow-hidden transition-all duration-500 glow-pulse hover:shadow-[0_0_40px_-8px_hsl(var(--accent-glow)/0.5)]"
          >
            <span className="relative z-10">Start a Strategic Conversation</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          </a>
          <a
            href="#capabilities"
            className="inline-flex items-center justify-center px-9 py-4 text-sm font-semibold tracking-wide border border-border text-foreground rounded-full hover:border-primary/40 hover:bg-surface-elevated transition-all duration-500"
          >
            Explore Capabilities
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;

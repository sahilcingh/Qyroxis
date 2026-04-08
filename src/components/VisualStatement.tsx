import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import architectureImg from "@/assets/architecture.jpg";

const VisualStatement = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-0 overflow-hidden">
      {/* Parallax background image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={architectureImg}
          alt="Modern architecture"
          className="w-full h-full object-cover scale-110"
          loading="lazy"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-background/80 dark:bg-background/85" />
        <div className="absolute inset-0 bg-gradient-radial-accent" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto text-center py-40 px-6">
        <motion.h2
          style={{ opacity }}
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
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

import { motion } from "framer-motion";
import cloudTechImg from "@/assets/cloud-tech.jpg";

const steps = [
  {
    number: "01",
    title: "Diagnose Operational Architecture",
    description:
      "We analyze your current systems, workflows, and structural dependencies.",
  },
  {
    number: "02",
    title: "Engineer Precision Systems",
    description:
      "We design and build tailored software aligned with your business mechanics.",
  },
  {
    number: "03",
    title: "Deploy & Scale with Confidence",
    description:
      "We ensure stable deployment, performance optimization, and long-term scalability.",
  },
];

const ApproachSection = () => {
  return (
    <section id="approach" className="relative py-36 px-6 bg-gradient-section noise-overlay overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px glow-line" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-[11px] font-semibold tracking-[0.35em] uppercase text-muted-foreground mb-5 block">
            Our Approach
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.02em]">
            A Structured Framework
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Steps */}
          <div className="space-y-0 relative">
            {/* Vertical connecting line */}
            <div className="absolute left-[23px] top-12 bottom-12 w-px bg-gradient-to-b from-primary/20 via-border to-primary/20 hidden md:block" />

            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative p-6 md:pl-16 group"
              >
                <div className="absolute left-0 top-6 hidden md:flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-border bg-surface-elevated flex items-center justify-center group-hover:border-primary/40 transition-colors duration-500">
                    <span className="text-sm font-bold text-primary">{step.number}</span>
                  </div>
                </div>
                <span className="md:hidden text-xs font-bold text-primary mb-2 block">Step {step.number}</span>
                <h3 className="text-lg font-bold mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-lg overflow-hidden relative group"
          >
            <img
              src={cloudTechImg}
              alt="Cloud technology infrastructure"
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              width={1280}
              height={720}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;

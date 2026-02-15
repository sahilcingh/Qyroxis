import { motion } from "framer-motion";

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
    <section className="relative py-36 px-6 bg-gradient-section noise-overlay overflow-hidden">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative p-8 md:p-10 text-center md:text-left"
            >
              <div className="relative inline-block mb-8">
                <span className="text-5xl font-black text-primary/15 tracking-tight">
                  {step.number}
                </span>
                <div className="absolute -bottom-2 left-0 w-8 h-px bg-primary/40" />
              </div>
              <h3 className="text-lg font-bold mb-4 tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;

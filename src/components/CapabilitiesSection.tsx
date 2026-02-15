import { motion } from "framer-motion";

const capabilities = [
  {
    title: "Enterprise Systems",
    description:
      "Scalable backend architectures engineered for operational heavy lifting — from inventory ecosystems to complex record infrastructures.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
        <rect x="4" y="4" width="20" height="20" rx="1" />
        <line x1="4" y1="10" x2="24" y2="10" />
        <line x1="4" y1="16" x2="24" y2="16" />
        <line x1="10" y1="10" x2="10" y2="24" />
        <line x1="18" y1="4" x2="18" y2="10" />
      </svg>
    ),
  },
  {
    title: "Cross-Platform Applications",
    description:
      "High-fidelity mobile and web applications delivering seamless performance across environments.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
        <rect x="2" y="5" width="16" height="12" rx="1" />
        <rect x="20" y="3" width="6" height="22" rx="1" />
        <line x1="2" y1="14" x2="18" y2="14" />
        <line x1="20" y1="21" x2="26" y2="21" />
        <circle cx="23" cy="23" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Intelligent Automation",
    description:
      "Custom automation frameworks that eliminate repetitive workflows and reduce operational friction.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
        <circle cx="14" cy="14" r="4" />
        <path d="M14 2v4M14 22v4M2 14h4M22 14h4" />
        <path d="M5.5 5.5l2.8 2.8M19.7 19.7l2.8 2.8M5.5 22.5l2.8-2.8M19.7 8.3l2.8-2.8" />
      </svg>
    ),
  },
  {
    title: "Cloud & Deployment Architecture",
    description:
      "Secure, scalable deployment strategies built for resilience, performance, and growth.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
        <path d="M6 20a5 5 0 0 1-.5-9.96A7 7 0 0 1 19.5 8.5 4.5 4.5 0 0 1 22 17H6z" />
        <line x1="10" y1="22" x2="10" y2="26" />
        <line x1="14" y1="20" x2="14" y2="26" />
        <line x1="18" y1="22" x2="18" y2="26" />
      </svg>
    ),
  },
];

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-accent" />
      <div className="absolute inset-0 noise-overlay" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-[11px] font-semibold tracking-[0.35em] uppercase text-muted-foreground mb-5 block">
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.02em]">
            What We Engineer
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-8 md:p-10 rounded-sm bg-card/80 backdrop-blur-sm glow-card hover:glow-card-hover transition-all duration-700 cursor-default"
            >
              {/* Animated accent border top */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-700" />

              <div className="mb-7 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                {cap.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 tracking-tight">
                {cap.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;

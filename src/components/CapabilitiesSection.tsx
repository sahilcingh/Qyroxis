import { motion } from "framer-motion";
import { Server, Smartphone, Cpu, Cloud } from "lucide-react";
import serverRoomImg from "@/assets/server-room.jpg";

const capabilities = [
  {
    title: "Enterprise Systems",
    description:
      "Scalable backend architectures engineered for operational heavy lifting â€” from inventory ecosystems to complex record infrastructures.",
    icon: Server,
  },
  {
    title: "Cross-Platform Applications",
    description:
      "High-fidelity mobile and web applications delivering seamless performance across environments.",
    icon: Smartphone,
  },
  {
    title: "Intelligent Automation",
    description:
      "Custom automation frameworks that eliminate repetitive workflows and reduce operational friction.",
    icon: Cpu,
  },
  {
    title: "Cloud & Deployment Architecture",
    description:
      "Secure, scalable deployment strategies built for resilience, performance, and growth.",
    icon: Cloud,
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

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 rounded-lg overflow-hidden relative group"
        >
          <img
            src={serverRoomImg}
            alt="Enterprise server infrastructure"
            className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            width={1280}
            height={720}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-8 md:p-10 rounded-lg bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 glow-card hover:glow-card-hover transition-all duration-700 cursor-default hover:-translate-y-1"
            >
              {/* Animated accent border top */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-700" />

              <div className="mb-7 opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 origin-left">
                <cap.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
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


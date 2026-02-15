import { Server, Smartphone, Cog, Cloud } from "lucide-react";

const capabilities = [
  {
    icon: Server,
    title: "Enterprise Systems",
    description:
      "Scalable backend architectures engineered for operational heavy lifting — from inventory ecosystems to complex record infrastructures.",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Applications",
    description:
      "High-fidelity mobile and web applications delivering seamless performance across environments.",
  },
  {
    icon: Cog,
    title: "Intelligent Automation",
    description:
      "Custom automation frameworks that eliminate repetitive workflows and reduce operational friction.",
  },
  {
    icon: Cloud,
    title: "Cloud & Deployment Architecture",
    description:
      "Secure, scalable deployment strategies built for resilience, performance, and growth.",
  },
];

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground mb-4 block">
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            What We Engineer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="group p-8 md:p-10 rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              <cap.icon className="w-6 h-6 text-primary mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold mb-4 tracking-tight">
                {cap.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;

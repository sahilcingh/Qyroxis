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
    <section className="py-32 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground mb-4 block">
            Our Approach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            A Structured Framework
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="relative p-8 md:p-10">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 right-0 w-px h-16 -translate-y-1/2 bg-border" />
              )}

              <span className="text-4xl font-bold text-primary/20 mb-6 block">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;

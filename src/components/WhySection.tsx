import { Check } from "lucide-react";

const points = [
  "Precision Engineering Mindset",
  "Business-Aligned Architecture",
  "Scalable Infrastructure",
  "Security-First Design",
  "Long-Term Strategic Partnership",
];

const WhySection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Built for Structure. Designed for Scale.
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 max-w-2xl mx-auto">
          {points.map((point) => (
            <div key={point} className="flex items-center gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-primary" strokeWidth={2} />
              </div>
              <span className="text-foreground font-medium">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;

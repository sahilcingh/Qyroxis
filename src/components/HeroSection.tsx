import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <span className="inline-block text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground border border-border px-5 py-2 rounded-sm">
            Strategic Technology Engineering
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Engineering Intelligent
          <br />
          Business Architecture.
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          Qyroxis designs precision software systems aligned to how your business operates — eliminating complexity and enabling scalable performance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold tracking-wide bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors duration-300"
          >
            Start a Strategic Conversation
          </a>
          <a
            href="#capabilities"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold tracking-wide border border-border text-foreground rounded-sm hover:bg-surface transition-colors duration-300"
          >
            Explore Capabilities
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;

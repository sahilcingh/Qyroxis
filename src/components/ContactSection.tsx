import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
  };

  return (
    <section id="contact" className="py-32 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Your Systems Should Be an Advantage —
            <br />
            Not a Limitation.
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Let's build infrastructure that supports your growth, not restricts it.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-5"
        >
          <input
            type="text"
            placeholder="Name"
            required
            maxLength={100}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-5 py-4 bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm"
          />
          <input
            type="text"
            placeholder="Company"
            required
            maxLength={100}
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-5 py-4 bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm"
          />
          <input
            type="email"
            placeholder="Email"
            required
            maxLength={255}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-5 py-4 bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm"
          />
          <textarea
            placeholder="Brief description of your project"
            rows={4}
            required
            maxLength={1000}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-5 py-4 bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none text-sm"
          />
          <button
            type="submit"
            className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-sm font-semibold text-sm tracking-wide hover:bg-primary/90 transition-colors duration-300"
          >
            Initiate a Strategic Discussion
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;

import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <span className="text-lg font-bold tracking-[-0.02em] text-heading">
          Qyroxis
        </span>
        <a
          href="#contact"
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;

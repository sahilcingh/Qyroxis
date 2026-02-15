import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-12 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <span className="text-lg font-bold tracking-[-0.02em] text-heading">
            Qyroxis
          </span>
          <a
            href="mailto:info@qyroxis.com"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            info@qyroxis.com
          </a>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <Linkedin className="w-5 h-5" strokeWidth={1.5} />
          </a>
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Qyroxis. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

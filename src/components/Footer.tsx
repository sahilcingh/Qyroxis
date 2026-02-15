import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <span className="text-lg font-bold tracking-tight text-heading">
            Qyroxis
          </span>
          <a
            href="mailto:info@qyroxis.com"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            info@qyroxis.com
          </a>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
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

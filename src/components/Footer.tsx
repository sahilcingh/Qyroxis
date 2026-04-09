import { Linkedin, Twitter, Github, Mail, ArrowUpRight } from "lucide-react";
import logoIconLight from "@/assets/Q_light.jpeg";
import logoIconDark from "@/assets/Q_dark.jpeg";

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Github, href: "#", label: "GitHub" },
];

const footerLinks = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-border/50 bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoIconLight} alt="Qyroxis" className="h-9 w-9 rounded-sm object-cover dark:hidden" />
              <img src={logoIconDark} alt="Qyroxis" className="h-9 w-9 rounded-sm object-cover hidden dark:block" />
              <span className="text-2xl font-extrabold tracking-[-0.03em] text-heading">
                Qyroxis
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Strategic technology engineering for modern enterprises. Precision systems aligned to your operational architecture.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground/80 hover:text-heading transition-colors duration-300 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-5">
              Connect
            </h4>
            <a
              href="mailto:info@qyroxis.com"
              className="text-sm text-foreground/80 hover:text-heading transition-colors duration-300 inline-flex items-center gap-2 mb-6"
            >
              <Mail className="w-4 h-4" />
              info@qyroxis.com
            </a>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2.5 rounded-sm border border-border bg-surface-elevated hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
                >
                  <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Qyroxis. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

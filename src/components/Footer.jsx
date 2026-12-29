import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { navLinks } from "../data/navigation";
import { personalInfo } from "../data/personalInfo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: GithubIcon, href: personalInfo.github, label: "GitHub" },
    { icon: LinkedinIcon, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <footer className="border-t border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.09)] bg-surface-950 light:bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold text-surface-100 light:text-surface-900 hover:text-primary-400 light:hover:text-primary-600 transition-colors inline-block py-1"
            >
              {personalInfo.name}
            </a>
            <p className="mt-2 text-sm text-surface-400 light:text-surface-600 leading-relaxed max-w-xs">
              {personalInfo.role} based in {personalInfo.location}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-medium text-surface-200 light:text-surface-900 mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 max-w-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex py-1.5 text-sm text-surface-400 light:text-surface-600 hover:text-surface-100 light:hover:text-surface-900 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-medium text-surface-200 light:text-surface-900 mb-3">
              Connect
            </h3>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label !== "Email" ? "_blank" : undefined}
                    rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-surface-900 light:bg-surface-50 border border-[rgba(238,240,245,0.1)] light:border-[rgba(17,24,39,0.1)] text-surface-400 light:text-surface-600 hover:text-surface-100 light:hover:text-surface-900 hover:border-[rgba(238,240,245,0.2)] light:hover:border-[rgba(17,24,39,0.2)] transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs text-surface-500 light:text-surface-600 tabular-nums">
            © {currentYear} {personalInfo.name}
          </p>
          <p className="text-xs text-surface-500 light:text-surface-600">
            React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

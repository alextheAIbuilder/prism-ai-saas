import { Sparkles, Twitter, Github, Linkedin } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Developers: ["Documentation", "API Reference", "SDKs", "Integrations", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "DPA", "Security"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-5 group w-fit">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-blue-500 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <Sparkles className="absolute inset-0 m-auto w-4 h-4 text-white z-10" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Prism<span className="gradient-text">AI</span>
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-[220px]">
              AI-powered analytics that turns raw data into crystal-clear intelligence.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <Twitter size={16} />, href: "#", label: "Twitter" },
                { icon: <Github size={16} />, href: "#", label: "GitHub" },
                { icon: <Linkedin size={16} />, href: "#", label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/[0.15] hover:bg-white/[0.06] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © 2025 Prism AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="inline-flex w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All systems operational
            </span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-600">
              Made with ❤️ from San Francisco
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

const logos = [
  { name: "Vercel", icon: "▲" },
  { name: "Linear", icon: "◈" },
  { name: "Stripe", icon: "S" },
  { name: "Notion", icon: "N" },
  { name: "Figma", icon: "F" },
  { name: "GitHub", icon: "⊕" },
  { name: "Loom", icon: "◎" },
  { name: "Retool", icon: "R" },
];

// Duplicate for seamless loop
const allLogos = [...logos, ...logos];

export default function TrustedBy() {
  return (
    <section className="py-16 sm:py-20 border-t border-b border-white/[0.04] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <p className="text-center text-sm text-slate-500 font-medium uppercase tracking-widest mb-10">
            Trusted by engineering teams at
          </p>
        </AnimatedSection>

        {/* Scrolling logos */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#08070E] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#08070E] to-transparent z-10" />

          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-8 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ width: "max-content" }}
            >
              {allLogos.map((logo, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-300 group cursor-pointer whitespace-nowrap min-w-[140px] justify-center"
                >
                  <span className="text-lg font-bold text-slate-500 group-hover:text-violet-400 transition-colors font-mono">
                    {logo.icon}
                  </span>
                  <span className="text-sm font-semibold text-slate-500 group-hover:text-slate-300 transition-colors tracking-wide">
                    {logo.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <AnimatedSection delay={0.2} className="mt-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto text-center">
            {[
              { value: "2,400+", label: "Teams worldwide" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "10B+", label: "Events processed" },
              { value: "<50ms", label: "Query latency" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

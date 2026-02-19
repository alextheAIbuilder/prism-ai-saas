"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  BarChart3,
  Brain,
  Shield,
  Zap,
  Globe,
  Users,
  Code2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: <Brain size={24} />,
    title: "AI-Powered Predictions",
    description:
      "Our ML models analyze patterns across billions of data points to forecast outcomes with 99.1% accuracy — up to 90 days in advance.",
    size: "large",
    gradient: "from-violet-500/20 to-blue-500/10",
    accent: "violet",
    code: `prism.predict({
  metric: "revenue",
  horizon: "30d",
  confidence: 0.94
})
// → { value: 2.8M, ci: [2.6M, 3.1M] }`,
  },
  {
    icon: <Zap size={24} />,
    title: "Real-time Streaming",
    description:
      "Process millions of events per second with sub-50ms latency. Never miss a moment that matters.",
    size: "small",
    gradient: "from-blue-500/20 to-violet-500/10",
    accent: "blue",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Bento Dashboards",
    description:
      "Drag-and-drop, pixel-perfect dashboards that auto-layout to any screen. Ship beautiful reports in minutes, not days.",
    size: "small",
    gradient: "from-violet-500/15 to-pink-500/10",
    accent: "violet",
  },
  {
    icon: <Globe size={24} />,
    title: "Global Edge Network",
    description:
      "Data ingestion at 300+ edge locations worldwide. Your analytics are always close to your users.",
    size: "small",
    gradient: "from-emerald-500/15 to-blue-500/10",
    accent: "emerald",
    globe: true,
  },
  {
    icon: <Shield size={24} />,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II, GDPR compliant. End-to-end encryption, SSO, audit logs, and custom data residency.",
    size: "small",
    gradient: "from-slate-500/10 to-violet-500/10",
    accent: "slate",
  },
  {
    icon: <Code2 size={24} />,
    title: "Developer-First APIs",
    description:
      "SDKs for every language, a GraphQL API, webhooks, and native integrations with 200+ data sources.",
    size: "medium",
    gradient: "from-blue-500/15 to-violet-500/10",
    accent: "blue",
    code: `npm install @prismai/sdk`,
  },
  {
    icon: <Users size={24} />,
    title: "Team Collaboration",
    description:
      "Share dashboards, set alerts, annotate anomalies, and keep your whole team aligned on what matters.",
    size: "medium",
    gradient: "from-violet-500/15 to-blue-500/10",
    accent: "violet",
  },
  {
    icon: <Sparkles size={24} />,
    title: "AI Copilot",
    description: "Ask questions in plain English. Get SQL queries, chart recommendations, and automated reports — instantly.",
    size: "small",
    gradient: "from-amber-500/10 to-violet-500/15",
    accent: "amber",
  },
];

const accentColors: Record<string, string> = {
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  slate: "text-slate-300 bg-slate-500/10 border-slate-500/20",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

function FeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer
        ${feature.size === "large" ? "md:col-span-2 md:row-span-2" : ""}
        ${feature.size === "medium" ? "md:col-span-1" : ""}
      `}
    >
      {/* Card background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div className="absolute inset-0 bg-[#0D0C18]/60" />
      <div className="absolute inset-0 border border-white/[0.06] group-hover:border-white/[0.12] transition-colors duration-500 rounded-2xl" />

      {/* Shimmer on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12" />
      </div>

      <div className="relative p-6 h-full flex flex-col">
        {/* Icon */}
        <div
          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border mb-4 ${accentColors[feature.accent]}`}
        >
          {feature.icon}
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-100 transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          {feature.description}
        </p>

        {/* Code snippet for large card */}
        {feature.size === "large" && feature.code && (
          <div className="mt-6 p-4 rounded-xl bg-black/40 border border-white/[0.06] font-mono text-xs leading-relaxed overflow-hidden">
            <div className="flex gap-1.5 mb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>
            <pre className="text-slate-400">
              {feature.code.split("\n").map((line, i) => (
                <div key={i} className={line.startsWith("//") ? "text-slate-600" : line.includes("predict") || line.includes("value") ? "text-violet-400" : "text-slate-300"}>
                  {line}
                </div>
              ))}
            </pre>
          </div>
        )}

        {/* Small code badge for sdk card */}
        {feature.size === "medium" && feature.code && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black/40 border border-white/[0.06] font-mono text-xs text-violet-400 self-start">
            <span className="text-slate-500">$</span>
            {feature.code}
          </div>
        )}

        {/* Globe SVG for global card */}
        {feature.globe && (
          <div className="mt-auto pt-4 flex justify-end">
            <div className="relative w-16 h-16 opacity-40 group-hover:opacity-70 transition-opacity">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full rounded-full border border-emerald-500/30"
              />
              <div className="absolute inset-2 rounded-full border border-emerald-500/20" />
              <div className="absolute inset-4 rounded-full bg-emerald-500/10" />
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400"
                  style={{
                    top: `${20 + i * 25}%`,
                    left: `${15 + i * 30}%`,
                  }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.7 }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <SectionLabel className="justify-center">Features</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Everything you need to{" "}
            <span className="gradient-text">move faster</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-lg">
            Prism AI packs a decade of analytics wisdom into one modern platform. 
            No bloat. No compromise.
          </p>
        </AnimatedSection>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { Database, Cpu, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Database size={28} />,
    title: "Connect your data",
    description:
      "Plug in any data source in minutes. Native connectors for databases, SaaS tools, data warehouses, and custom APIs. No ETL pipelines needed.",
    highlights: ["Postgres, Snowflake, BigQuery", "Salesforce, HubSpot, Stripe", "Custom webhooks & REST APIs"],
    color: "violet",
  },
  {
    number: "02",
    icon: <Cpu size={28} />,
    title: "AI processes & learns",
    description:
      "Our AI engine automatically detects schema, cleans data, identifies trends, and trains predictive models — all without writing a single line of code.",
    highlights: ["Auto schema detection", "Anomaly detection", "ML model training"],
    color: "blue",
  },
  {
    number: "03",
    icon: <TrendingUp size={28} />,
    title: "Get crystal-clear insights",
    description:
      "Receive AI-generated reports, real-time alerts, revenue forecasts, and interactive dashboards. Share with your team in one click.",
    highlights: ["Natural language insights", "Slack & email alerts", "Shareable dashboards"],
    color: "emerald",
  },
];

const colorMap: Record<string, { text: string; border: string; bg: string; glow: string; dot: string }> = {
  violet: {
    text: "text-violet-400",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    glow: "shadow-[0_0_30px_rgba(139,92,246,0.2)]",
    dot: "bg-violet-500",
  },
  blue: {
    text: "text-blue-400",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    dot: "bg-blue-500",
  },
  emerald: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    glow: "shadow-[0_0_30px_rgba(16,185,129,0.2)]",
    dot: "bg-emerald-500",
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] orb-purple opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <SectionLabel className="justify-center">How it works</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            From raw data to{" "}
            <span className="gradient-text">clear decisions</span>
            <br />in 3 steps
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-lg">
            Set up in under 10 minutes. No data engineers required.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[calc(33.33%-16px)] right-[calc(33.33%-16px)] h-px bg-gradient-to-r from-violet-500/40 via-blue-500/40 to-emerald-500/40 z-0" />

          {steps.map((step, i) => {
            const colors = colorMap[step.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative"
              >
                {/* Step card */}
                <div className={`relative p-6 sm:p-8 rounded-2xl border ${colors.border} bg-gradient-to-br from-white/[0.03] to-transparent hover:from-white/[0.05] transition-all duration-500 group ${colors.glow} hover:shadow-[0_0_50px_rgba(139,92,246,0.15)]`}>
                  {/* Number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`relative flex items-center justify-center w-14 h-14 rounded-2xl border ${colors.border} ${colors.bg} group-hover:scale-110 transition-transform duration-300 z-10`}>
                      <span className={colors.text}>{step.icon}</span>
                      <span className={`absolute -top-2 -right-2 w-5 h-5 rounded-full ${colors.dot} text-[10px] font-bold text-white flex items-center justify-center`}>
                        {i + 1}
                      </span>
                    </div>
                    <span className={`text-4xl font-black ${colors.text} opacity-20 font-mono`}>
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white/90">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {step.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {step.highlights.map((h, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-400">
                        <div className={`w-1.5 h-1.5 rounded-full ${colors.dot} shrink-0`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.4} className="mt-14 text-center">
          <p className="text-slate-400 mb-6">
            Average setup time:{" "}
            <span className="text-white font-semibold">8 minutes</span>
          </p>
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 hover:bg-violet-500/20 hover:border-violet-500/50 text-sm font-semibold transition-all duration-300"
          >
            Start your free trial — no credit card needed
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}

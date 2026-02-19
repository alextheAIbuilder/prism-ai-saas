"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { Check, Zap, Star } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams and early-stage startups.",
    priceMonthly: 49,
    priceYearly: 39,
    icon: <Zap size={20} />,
    color: "blue",
    features: [
      "Up to 5 data sources",
      "1M events/month",
      "5 dashboards",
      "Basic AI insights",
      "7-day data retention",
      "Email support",
      "REST API access",
    ],
    cta: "Start free trial",
    popular: false,
  },
  {
    name: "Growth",
    description: "For scaling teams who need more power and flexibility.",
    priceMonthly: 149,
    priceYearly: 119,
    icon: <Star size={20} />,
    color: "violet",
    features: [
      "Unlimited data sources",
      "50M events/month",
      "Unlimited dashboards",
      "Advanced AI predictions",
      "90-day data retention",
      "Priority support",
      "GraphQL API",
      "Team collaboration",
      "Custom alerts",
      "Slack integration",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Custom plans for large organizations with complex needs.",
    priceMonthly: null,
    priceYearly: null,
    icon: null,
    color: "slate",
    features: [
      "Unlimited everything",
      "Custom event volume",
      "Unlimited retention",
      "Custom ML models",
      "Dedicated support",
      "SLA guarantee",
      "SSO & SAML",
      "Custom data residency",
      "Audit logs",
      "Private cloud option",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

const colorMap: Record<string, { border: string; badge: string; glow: string; iconBg: string }> = {
  blue: {
    border: "border-white/[0.08]",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    glow: "",
    iconBg: "bg-blue-500/10 text-blue-400",
  },
  violet: {
    border: "border-violet-500/40",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/30",
    glow: "shadow-[0_0_60px_rgba(139,92,246,0.15)]",
    iconBg: "bg-violet-500/10 text-violet-400",
  },
  slate: {
    border: "border-white/[0.08]",
    badge: "bg-slate-500/10 text-slate-400 border-slate-500/30",
    glow: "",
    iconBg: "bg-slate-500/10 text-slate-400",
  },
};

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] orb-purple opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center">Pricing</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Simple,{" "}
            <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-lg mb-8">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                !yearly ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                yearly ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
                Save 20%
              </span>
            </button>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => {
            const colors = colorMap[plan.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className={`relative rounded-2xl border ${colors.border} ${colors.glow} overflow-hidden group ${
                  plan.popular ? "md:-mt-4" : ""
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 via-blue-500 to-violet-600" />
                )}

                <div className={`p-6 sm:p-8 ${plan.popular ? "bg-gradient-to-b from-violet-500/[0.08] to-transparent" : "bg-gradient-to-b from-white/[0.02] to-transparent"}`}>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      {plan.icon && (
                        <div className={`p-1.5 rounded-lg ${colors.iconBg}`}>
                          {plan.icon}
                        </div>
                      )}
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    </div>
                    {plan.popular && (
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${colors.badge}`}>
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    {plan.priceMonthly !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">
                          ${yearly ? plan.priceYearly : plan.priceMonthly}
                        </span>
                        <span className="text-slate-400 text-sm">/month</span>
                        {yearly && (
                          <span className="ml-2 text-[11px] text-emerald-400 line-through text-slate-500">
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="text-3xl font-bold text-white">Custom</div>
                    )}
                    {plan.priceMonthly !== null && yearly && (
                      <p className="text-xs text-emerald-400 mt-1">
                        Billed yearly — save ${((plan.priceMonthly! - plan.priceYearly!) * 12)}
                      </p>
                    )}
                  </div>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? "primary" : "secondary"}
                    size="md"
                    className="w-full mb-6"
                    glow={plan.popular}
                  >
                    {plan.cta}
                  </Button>

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <Check
                          size={15}
                          className={`mt-0.5 shrink-0 ${plan.popular ? "text-violet-400" : "text-slate-400"}`}
                        />
                        <span className="text-sm text-slate-400">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <AnimatedSection delay={0.4} className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            All plans include a{" "}
            <span className="text-white">14-day free trial</span>. No credit card required.
            Cancel anytime.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            {["SOC 2 Type II", "GDPR Compliant", "99.9% Uptime SLA", "24/7 Support"].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5 text-xs text-slate-500">
                <Check size={12} className="text-violet-400" />
                {badge}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

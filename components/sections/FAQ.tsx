"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How does the 14-day free trial work?",
    a: "Sign up and get full access to Prism AI's Growth plan features for 14 days — no credit card required. You can connect data sources, build dashboards, and explore AI predictions. At the end of the trial, choose a plan or your account reverts to our free tier.",
  },
  {
    q: "What data sources can I connect?",
    a: "Prism AI connects to 200+ data sources out of the box: databases (PostgreSQL, MySQL, MongoDB, Snowflake, BigQuery, Redshift), SaaS tools (Salesforce, HubSpot, Stripe, Shopify), cloud platforms (AWS, GCP, Azure), and custom REST/GraphQL APIs. No ETL pipelines needed.",
  },
  {
    q: "How accurate are the AI predictions?",
    a: "Our ML models average 99.1% accuracy on revenue and user behavior predictions across our customer base. Accuracy improves over time as the models learn your specific patterns. Every prediction includes a confidence score so you know exactly how much to trust it.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. Prism AI is SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We offer custom data residency for Enterprise customers. Your data is never used to train models for other customers.",
  },
  {
    q: "Can I use Prism AI alongside my existing BI tools?",
    a: "Yes. Many customers use Prism alongside tools like Tableau or Metabase. Our REST and GraphQL APIs let you export data anywhere. We also have native embeds so you can display Prism dashboards inside your existing tools or product.",
  },
  {
    q: "What happens if I exceed my event limit?",
    a: "We don't cut off your data. If you exceed your monthly event limit, we'll notify you and you can upgrade your plan. We apply a small overage fee (shown in your plan details) for any events beyond your limit, rather than dropping data.",
  },
  {
    q: "Do you offer discounts for startups or non-profits?",
    a: "Yes! We offer a 50% discount for early-stage startups (under $1M ARR) and non-profit organizations. Contact us at startups@prismai.io with proof of eligibility. We also have a free tier for open-source projects.",
  },
  {
    q: "How do I get support?",
    a: "Starter plans get email support with a 24-hour response time. Growth plans get priority support with a 4-hour response time. Enterprise customers get a dedicated success manager and 24/7 support. All plans have access to our documentation, community Discord, and video tutorials.",
  },
];

function FAQItem({ item, index }: { item: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        open
          ? "border-violet-500/30 bg-violet-500/[0.04]"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] hover:bg-white/[0.03]"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left group"
      >
        <span
          className={`text-sm sm:text-base font-medium transition-colors duration-200 ${
            open ? "text-white" : "text-slate-300 group-hover:text-white"
          }`}
        >
          {item.q}
        </span>
        <span
          className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
            open
              ? "border-violet-500/40 bg-violet-500/10 text-violet-400"
              : "border-white/10 bg-white/[0.03] text-slate-400 group-hover:border-white/20"
          }`}
        >
          {open ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="px-5 sm:px-6 pb-5 sm:pb-6">
              <p className="text-sm text-slate-400 leading-relaxed border-t border-white/[0.05] pt-4">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <SectionLabel className="justify-center">FAQ</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Common <span className="gradient-text">questions</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="mailto:support@prismai.io" className="text-violet-400 hover:text-violet-300 underline underline-offset-4">
              Chat with our team.
            </a>
          </p>
        </AnimatedSection>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} item={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

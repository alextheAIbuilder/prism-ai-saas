"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] orb-purple opacity-30" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] orb-blue opacity-20" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Card */}
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden">
            {/* Border gradient */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-transparent p-px">
              <div className="absolute inset-0 rounded-3xl bg-[#08070E]" />
            </div>

            {/* Gradient border trick */}
            <div className="relative rounded-3xl border border-white/[0.08] bg-gradient-to-br from-violet-600/[0.08] via-blue-600/[0.04] to-transparent p-10 sm:p-16 text-center overflow-hidden">
              {/* Inner glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

              {/* Animated dots */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-violet-400/40"
                  style={{
                    left: `${10 + i * 27}%`,
                    top: `${15 + (i % 2) * 60}%`,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0.3, 0.7, 0.3],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 3 + i * 0.8,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* Content */}
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-8"
                >
                  <Sparkles size={14} />
                  Start your free trial today
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight"
                >
                  Your data has
                  <br />
                  the <span className="gradient-text">answers.</span>
                  <br />
                  Prism finds them.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="max-w-xl mx-auto text-slate-400 text-lg mb-10 leading-relaxed"
                >
                  Join 2,400+ teams making smarter decisions with AI-powered analytics.
                  Set up in minutes. No data team required.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                  <Button size="lg" variant="primary" glow>
                    Start for free — 14 days
                    <ArrowRight size={17} />
                  </Button>
                  <Button size="lg" variant="secondary">
                    Book a demo
                  </Button>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 text-sm text-slate-600"
                >
                  No credit card · Cancel anytime · SOC 2 certified
                </motion.p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowRight, Play, Zap } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Glow orbs */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[900px] h-[600px] orb-purple opacity-60" />
        <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] orb-blue opacity-40" />
        <div className="absolute top-[20%] right-[15%] w-[350px] h-[350px] orb-purple opacity-30" />
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-violet-400/60"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Announcement badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/5 text-sm text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/50 transition-all duration-300 group"
          >
            <span className="flex items-center gap-1.5">
              <Zap size={13} className="text-violet-400" />
              <span className="font-medium">Prism AI 2.0 is here</span>
            </span>
            <span className="text-slate-500">—</span>
            <span className="text-slate-400 group-hover:text-white transition-colors">
              See what&apos;s new
            </span>
            <ArrowRight size={13} className="text-slate-500 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" />
          </a>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6"
        >
          See through
          <br />
          <span className="gradient-text">the noise.</span>
          <br />
          <span className="text-slate-300">Predict what&apos;s next.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 leading-relaxed mb-10"
        >
          Prism AI transforms raw data into crystal-clear intelligence. Real-time analytics, 
          AI-powered predictions, and actionable insights — all in one beautiful platform.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" variant="primary" glow className="min-w-[200px]">
            Start for free
            <ArrowRight size={16} />
          </Button>
          <button className="inline-flex items-center gap-3 px-6 py-3.5 text-base text-slate-300 hover:text-white transition-colors group">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 group-hover:bg-white/10 transition-all">
              <Play size={14} className="text-white ml-0.5" />
            </span>
            Watch demo
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500 mb-16"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[
                "bg-violet-500",
                "bg-blue-500",
                "bg-emerald-500",
                "bg-pink-500",
                "bg-amber-500",
              ].map((color, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full border-2 border-[#08070E] ${color} flex items-center justify-center text-[10px] font-bold text-white`}
                >
                  {["A", "B", "C", "D", "E"][i]}
                </div>
              ))}
            </div>
            <span>
              <strong className="text-white">2,400+</strong> teams trust Prism
            </span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1">
              <strong className="text-white">4.9/5</strong> from 800+ reviews
            </span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <span>No credit card required</span>
        </motion.div>

        {/* Product mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow behind mockup */}
          <div className="absolute -inset-4 bg-gradient-to-t from-violet-600/20 via-blue-600/10 to-transparent rounded-2xl blur-2xl" />
          
          {/* Browser chrome */}
          <div className="relative rounded-xl overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.7)]">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0D0C18] border-b border-white/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex-1 mx-4">
                <div className="max-w-xs mx-auto flex items-center gap-2 px-3 py-1 rounded bg-white/5 text-xs text-slate-500">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  app.prismai.io/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard UI */}
            <div className="bg-[#0A0916] p-4 sm:p-6">
              {/* Top stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[
                  { label: "Total Revenue", value: "$2.4M", change: "+12.5%", positive: true },
                  { label: "Active Users", value: "84,231", change: "+8.2%", positive: true },
                  { label: "Conversion", value: "3.24%", change: "-0.4%", positive: false },
                  { label: "AI Accuracy", value: "99.1%", change: "+1.2%", positive: true },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                  >
                    <p className="text-[10px] text-slate-500 mb-1">{stat.label}</p>
                    <p className="text-sm sm:text-base font-bold text-white">{stat.value}</p>
                    <p className={`text-[10px] font-medium ${stat.positive ? "text-emerald-400" : "text-red-400"}`}>
                      {stat.change}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Chart area */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Main chart */}
                <div className="sm:col-span-2 p-4 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-slate-500">Revenue trend</p>
                      <p className="text-sm font-semibold text-white">Last 30 days</p>
                    </div>
                    <Badge variant="green" className="text-[10px]">↑ 12.5%</Badge>
                  </div>
                  {/* SVG chart */}
                  <svg viewBox="0 0 400 120" className="w-full h-20" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 0,90 C 50,85 70,70 100,60 C 130,50 150,75 180,55 C 210,35 230,45 260,30 C 290,15 320,35 350,20 C 370,10 390,15 400,10"
                      fill="none"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#60a5fa" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0,90 C 50,85 70,70 100,60 C 130,50 150,75 180,55 C 210,35 230,45 260,30 C 290,15 320,35 350,20 C 370,10 390,15 400,10 L 400,120 L 0,120 Z"
                      fill="url(#chartGrad)"
                    />
                  </svg>
                </div>

                {/* Side widget */}
                <div className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-xs text-slate-500 mb-3">AI Predictions</p>
                  <div className="space-y-2">
                    {[
                      { label: "Next month revenue", value: "$2.8M", conf: 94 },
                      { label: "Churn risk users", value: "1,240", conf: 87 },
                      { label: "Best ad channel", value: "LinkedIn", conf: 91 },
                    ].map((pred, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">{pred.label}</span>
                          <span className="text-violet-400 font-mono">{pred.conf}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${pred.conf}%` }}
                            transition={{ duration: 1, delay: 1.2 + i * 0.2 }}
                          />
                        </div>
                        <p className="text-xs font-semibold text-white">{pred.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating notification cards */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="absolute -left-4 sm:-left-12 top-1/3 glass-card rounded-xl p-3 shadow-card border border-white/[0.08] max-w-[180px] hidden sm:block"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[10px] font-semibold text-white">Anomaly Detected</span>
            </div>
            <p className="text-[9px] text-slate-400 leading-relaxed">Traffic spike +340% in EU region. AI recommends scaling servers.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="absolute -right-4 sm:-right-12 top-1/2 glass-card rounded-xl p-3 shadow-card border border-white/[0.08] max-w-[160px] hidden sm:block"
          >
            <div className="text-[10px] text-slate-400 mb-1">Revenue forecast</div>
            <div className="text-lg font-bold gradient-text">$2.8M</div>
            <div className="text-[10px] text-emerald-400">↑ 94% confidence</div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#08070E] to-transparent pointer-events-none" />
    </section>
  );
}

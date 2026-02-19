"use client";
import { motion, useAnimationFrame } from "framer-motion";
import { useRef, useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";

const testimonials = [
  {
    quote:
      "Prism AI cut our analytics setup from 3 weeks to 3 hours. The AI predictions are scary accurate — we increased revenue by 23% in the first quarter alone.",
    name: "Sarah Chen",
    role: "CTO",
    company: "Momentum Labs",
    avatar: "SC",
    color: "bg-violet-600",
    stars: 5,
  },
  {
    quote:
      "Finally, a data platform that doesn't require a dedicated data team. Prism AI's copilot lets anyone on my team ask questions and get real answers instantly.",
    name: "Marcus Webb",
    role: "Head of Growth",
    company: "Flowstate",
    avatar: "MW",
    color: "bg-blue-600",
    stars: 5,
  },
  {
    quote:
      "The bento dashboards are stunning. Our investors love the clarity. We went from messy spreadsheets to board-ready analytics in a single afternoon.",
    name: "Priya Sharma",
    role: "CEO & Co-founder",
    company: "Callisto AI",
    avatar: "PS",
    color: "bg-emerald-600",
    stars: 5,
  },
  {
    quote:
      "We process over 500M events per day through Prism. Rock-solid reliability, incredible speed, and the anomaly detection has saved us twice from major incidents.",
    name: "Jake Morrison",
    role: "VP of Engineering",
    company: "Atmos Systems",
    avatar: "JM",
    color: "bg-pink-600",
    stars: 5,
  },
  {
    quote:
      "Switched from Tableau + dbt + Looker to just Prism AI. We cut our data stack cost by 70% and our team actually uses the dashboards now because they're beautiful.",
    name: "Aiko Tanaka",
    role: "Data Lead",
    company: "Helix Finance",
    avatar: "AT",
    color: "bg-amber-600",
    stars: 5,
  },
  {
    quote:
      "The 14-day trial convinced me in 2 hours. The AI copilot answered questions I didn't even know I had about our data. It's like having a senior analyst 24/7.",
    name: "Leon Dupont",
    role: "Product Manager",
    company: "Vaultline",
    avatar: "LD",
    color: "bg-cyan-600",
    stars: 5,
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="flex-shrink-0 w-[340px] sm:w-[380px] p-6 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:border-white/[0.12] hover:from-white/[0.06] transition-all duration-500 group mx-2">
      <div className="flex justify-between items-start mb-4">
        <StarRating count={t.stars} />
        <svg className="w-6 h-6 text-slate-700" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed mb-5 group-hover:text-white transition-colors duration-300">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
        <div
          className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white shrink-0`}
        >
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-500">
            {t.role} @ {t.company}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollingRow({ items, speed = 30, reverse = false }: { items: typeof testimonials; speed?: number; reverse?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const [paused, setPaused] = useState(false);

  useAnimationFrame((_, delta) => {
    if (paused) return;
    if (!containerRef.current) return;
    const totalWidth = containerRef.current.scrollWidth / 2;
    xRef.current += (reverse ? -1 : 1) * (delta / 1000) * speed;
    if (xRef.current > totalWidth) xRef.current -= totalWidth;
    if (xRef.current < 0) xRef.current += totalWidth;
    containerRef.current.style.transform = `translateX(-${xRef.current}px)`;
  });

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={containerRef} className="flex" style={{ width: "max-content" }}>
        {[...items, ...items].map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section id="testimonials" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel className="justify-center">Testimonials</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Loved by{" "}
            <span className="gradient-text">engineering teams</span>
            <br />
            worldwide
          </h2>
          <p className="max-w-lg mx-auto text-slate-400 text-lg">
            Join 2,400+ teams who ship better products with Prism AI.
          </p>
        </AnimatedSection>
      </div>

      {/* Scrolling testimonials - full bleed */}
      <div className="space-y-4 relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#08070E] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#08070E] to-transparent z-10 pointer-events-none" />

        <ScrollingRow items={row1} speed={28} />
        <ScrollingRow items={row2} speed={22} reverse />
      </div>
    </section>
  );
}

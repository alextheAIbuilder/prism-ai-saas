# Prism AI — SaaS Landing Page

> A stunning, production-quality SaaS landing page for a fictional AI analytics product. Built to look like a $5K custom design.

![Prism AI](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=nextdotjs) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat&logo=tailwindcss) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat)

## ✨ Design Highlights

- **Dark theme** — Deep `#08070E` background with purple/blue gradient accents (Linear.app / Vercel aesthetic)
- **Hero section** — Bold animated gradient headline, live dashboard mockup, social proof
- **Bento grid features** — 8 feature cards in a responsive masonry layout
- **Scrolling testimonials** — Dual infinite-scroll rows with pause-on-hover
- **Interactive pricing** — Monthly/yearly toggle with animated price transitions
- **FAQ accordion** — Smooth AnimatePresence-powered accordion
- **Micro-interactions** — Hover effects on every interactive element
- **Scroll animations** — `useInView`-triggered entrance animations throughout

## 🚀 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 16 (App Router) | Framework |
| Tailwind CSS | v4 | Styling |
| Framer Motion | 12 | Animations |
| TypeScript | 5 | Type safety |
| Inter | Variable | Body font |
| JetBrains Mono | Variable | Code snippets |

## 📄 Sections

1. **Navbar** — Fixed glass navbar with scroll detection, mobile hamburger
2. **Hero** — Parallax orbs, animated headline, live dashboard UI mockup, floating notification cards
3. **Trusted By** — Infinite-scroll logo strip + stats row
4. **Features** — 8-card bento grid with icon, gradient card backgrounds, code snippets
5. **How It Works** — 3-step process with icon cards and connector line
6. **Pricing** — 3 tiers (Starter/Growth/Enterprise), monthly/yearly toggle
7. **Testimonials** — Dual infinite-scroll row with 6 testimonials, pause on hover
8. **FAQ** — 8 Q&As with smooth accordion animation
9. **CTA** — Full-width card with gradient border, animated particles
10. **Footer** — 4-column links + brand, social icons, status indicator

## 🏃 Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
02-prism-ai-saas/
├── app/
│   ├── globals.css       # Global styles + Tailwind v4 @theme
│   ├── layout.tsx        # Root layout + metadata + fonts
│   └── page.tsx          # Main page (section assembly)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Fixed nav with glass effect
│   │   └── Footer.tsx    # Full footer
│   ├── sections/
│   │   ├── Hero.tsx          # Full hero with parallax + mockup
│   │   ├── TrustedBy.tsx     # Logo strip + stats
│   │   ├── Features.tsx      # Bento grid
│   │   ├── HowItWorks.tsx    # 3-step process
│   │   ├── Pricing.tsx       # 3 tiers + toggle
│   │   ├── Testimonials.tsx  # Dual scroll rows
│   │   ├── FAQ.tsx           # Accordion
│   │   ├── CTASection.tsx    # Final CTA card
│   │   └── Footer.tsx        # Footer
│   └── ui/
│       ├── Button.tsx        # Motion button with variants
│       ├── Badge.tsx         # Colored badge
│       ├── AnimatedSection.tsx # Scroll-triggered wrapper
│       └── SectionLabel.tsx  # Section label with lines
├── lib/
│   └── utils.ts          # cn() utility
└── tailwind.config.ts    # Tailwind config
```

## 🎨 Design Tokens

| Token | Value |
|-------|-------|
| Background | `#08070E` |
| Surface | `#0D0C18` |
| Accent Purple | `#8b5cf6` |
| Accent Blue | `#3b82f6` |
| Text | `#e2e8f0` |
| Muted | `#6b7280` |

## 🚢 Deploying to Vercel

```bash
# Push to GitHub, then connect at vercel.com
# Or:
npx vercel --prod
```

---

Built with ❤️ — Part of the Prism AI portfolio project.

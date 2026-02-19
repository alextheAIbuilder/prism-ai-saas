"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  glow?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", children, className, glow = false, ...props }, ref) => {
    const base =
      "relative inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer select-none overflow-hidden";

    const variants = {
      primary:
        "bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 shadow-[0_0_0_1px_rgba(139,92,246,0.5)] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]",
      secondary:
        "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20",
      ghost: "text-slate-300 hover:text-white hover:bg-white/5",
      outline:
        "border border-violet-500/50 text-violet-400 hover:border-violet-400 hover:text-violet-300 hover:bg-violet-500/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-7 py-3.5 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(base, variants[variant], sizes[size], glow && "shadow-glow-sm", className)}
        {...(props as any)}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 ease-in-out" />
        )}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;

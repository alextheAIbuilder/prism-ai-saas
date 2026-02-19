import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "purple" | "blue" | "green" | "default";
  className?: string;
}

export default function Badge({ children, variant = "purple", className }: BadgeProps) {
  const variants = {
    purple:
      "bg-violet-500/10 text-violet-400 border border-violet-500/20 ring-1 ring-violet-500/10",
    blue: "bg-blue-500/10 text-blue-400 border border-blue-500/20 ring-1 ring-blue-500/10",
    green: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ring-1 ring-emerald-500/10",
    default: "bg-white/5 text-slate-300 border border-white/10",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

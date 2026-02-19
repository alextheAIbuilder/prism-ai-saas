import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-2 mb-4", className)}>
      <div className="h-px w-8 bg-gradient-to-r from-transparent to-violet-500" />
      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-violet-400">
        {children}
      </span>
      <div className="h-px w-8 bg-gradient-to-r from-violet-500 to-transparent" />
    </div>
  );
}

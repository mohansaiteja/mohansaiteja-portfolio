import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export function SkillBadge({ name, variant = "default", className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium transition-colors",
        variant === "default" &&
          "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200",
        variant === "accent" && "bg-accent/20 text-accent",
        variant === "outline" &&
          "border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-300",
        "hover:bg-accent/20 hover:text-accent dark:hover:bg-accent/20",
        className
      )}
    >
      {name}
    </span>
  );
}

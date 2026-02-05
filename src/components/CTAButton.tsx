import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-primary hover:bg-sky-300 dark:text-primary",
  secondary:
    "border-2 border-accent text-accent hover:bg-accent/10",
  outline:
    "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800",
  ghost: "text-accent hover:bg-accent/10",
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  onClick,
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]";

  const combined = cn(base, variantStyles[variant], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={combined} onClick={onClick}>
      {children}
    </button>
  );
}

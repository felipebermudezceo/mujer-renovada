import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "gold" | "ghost";
  className?: string;
  showArrow?: boolean;
};

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  );
}

export function Button({
  href = "#",
  children,
  variant = "gold",
  className,
  showArrow = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-wide transition-all duration-300 sm:text-sm";

  const variants = {
    gold: "border border-gold bg-white text-gold hover:bg-gold/5",
    ghost: "text-foreground hover:text-pink",
  };

  return (
    <a href={href} className={cn(baseStyles, variants[variant], className)}>
      {children}
      {showArrow && <ArrowIcon className="h-4 w-4" />}
    </a>
  );
}

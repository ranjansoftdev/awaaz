import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-awaaz-primary text-white shadow-sm hover:bg-awaaz-primary-dark active:scale-[0.98]",
  secondary:
    "border border-border bg-white text-slate-700 shadow-sm hover:bg-slate-50 active:scale-[0.98]",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  success:
    "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98]",
} as const;

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
} as const;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

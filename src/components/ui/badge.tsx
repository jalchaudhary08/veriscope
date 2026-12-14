import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-border-warm bg-cream-elevated text-ink-muted",
        accent: "border-accent/25 bg-accent-soft text-accent",
        sage: "border-sage/25 bg-sage-soft text-sage",
        amber: "border-amber-warm/25 bg-amber-soft text-amber-warm",
        crimson: "border-crimson/25 bg-crimson-soft text-crimson",
        dark: "border-charcoal-border bg-charcoal-card text-cream/85",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

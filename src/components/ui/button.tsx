import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs font-bold tracking-wide transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[.97]",
  {
    variants: {
      variant: {
        default: "bg-accent text-white shadow-[0_6px_18px_rgba(215,101,67,.18)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_rgba(215,101,67,.24)]",
        dark: "bg-charcoal text-cream shadow-sm hover:-translate-y-0.5 hover:bg-charcoal-soft hover:shadow-md",
        outline: "border border-border-warm bg-cream-elevated text-ink hover:border-accent/40 hover:bg-white",
        ghost: "text-ink-muted hover:bg-cream-muted hover:text-ink",
        darkOutline: "border border-charcoal-border bg-charcoal-card text-cream hover:border-accent/50 hover:bg-charcoal-soft",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-full px-4 text-[11px]",
        lg: "h-12 rounded-full px-6 text-xs",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

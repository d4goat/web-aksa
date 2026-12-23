import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-[8px] border-2 border-[#191A23] px-2.5 py-0.5 font-display text-xs font-semibold tracking-[0.02em]",
  {
    variants: {
      variant: {
        blue: "bg-[#1D4ED8] text-white",
        dark: "bg-[#191A23] text-[#F7F6F2]",
        light: "bg-[#F7F6F2] text-[#191A23]",
        warm: "bg-[#EAE8E1] text-[#191A23]",
      },
    },
    defaultVariants: {
      variant: "warm",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

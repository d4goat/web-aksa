import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[14px] font-display text-[15px] font-semibold transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] min-h-[44px] px-5 py-2.5 select-none",
  {
    variants: {
      variant: {
        "brutal-dark":
          "bg-[#191A23] text-[#F7F6F2] border-2 border-[#191A23] shadow-[0_4px_0_0_#1D4ED8] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none",
        "brutal-blue":
          "bg-[#1D4ED8] text-white border-2 border-[#191A23] shadow-[0_4px_0_0_#191A23] hover:bg-[#1E40AF] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none",
        "brutal-outline":
          "bg-transparent text-[#191A23] border-2 border-[#191A23] shadow-[0_4px_0_0_#191A23] hover:bg-[#EAE8E1] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none",
        "brutal-light":
          "bg-[#F7F6F2] text-[#191A23] border-2 border-[#191A23] shadow-[0_4px_0_0_#191A23] hover:bg-[#EAE8E1] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none",
        ghost:
          "bg-transparent text-[#191A23] hover:bg-[#EAE8E1] border-2 border-transparent",
      },
      size: {
        default: "min-h-[44px] px-5 py-2.5",
        sm: "min-h-[44px] px-4 py-2 text-sm",
        lg: "min-h-[50px] px-7 py-3 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "brutal-dark",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

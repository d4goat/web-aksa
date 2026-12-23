import * as React from "react";
import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-[28px] border-2 border-[#191A23]/20 bg-[#EAE8E1]",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };

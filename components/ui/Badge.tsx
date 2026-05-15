import { cn } from "@/lib/utils";
import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-[2px] bg-accent-cyan/10 border border-accent-cyan/30 px-2 py-[3px] text-[11px] font-bold uppercase tracking-[0.08em] text-accent-cyan font-mono",
        className
      )}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils";
import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "bg-elevated border border-dim rounded-[4px] text-primary font-code text-[14px] px-[14px] py-[10px] w-full transition-all focus:border-accent-cyan focus:outline-none focus:ring-[3px] focus:ring-accent-cyan/15 placeholder:text-tertiary",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "font-mono text-[13px] tracking-[0.06em] py-[10px] px-[22px] rounded-md transition-all duration-200 inline-flex items-center justify-center font-bold",
          variant === "primary" &&
            "bg-accent-cyan text-void border-none hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,255,200,0.35)]",
          variant === "ghost" &&
            "bg-transparent text-accent-cyan border border-accent-cyan hover:bg-accent-cyan/10",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

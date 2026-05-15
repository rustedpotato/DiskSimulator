import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, active, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-surface border rounded-sm p-6 relative transition-colors duration-200",
          active ? "border-l-4 border-l-accent-cyan border-accent-cyan/50" : "border-dim",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

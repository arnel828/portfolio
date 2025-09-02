import React, { ElementType, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface StarBorderProps<T extends ElementType> {
  as?: T;
  color?: string;
  speed?: string;
  className?: string;
  children: React.ReactNode;
}

const StarBorder = React.forwardRef<HTMLElement, StarBorderProps<ElementType> & ComponentPropsWithoutRef<any>>(
  ({ as, className, color, speed = "6s", children, ...props }, ref) => {
    const Component: any = as || "button";
    const defaultColor = color || "hsl(var(--foreground))";

    return (
      <Component
        ref={ref as any}
        className={cn("relative inline-block py-[1px] overflow-hidden rounded-[20px]", className)}
        {...props}
      >
        <div
          className={cn(
            "absolute w-[50px] h-[2px] bottom-0 left-1/2 -translate-x-1/2 rounded-full animate-star-movement-bottom z-0",
            "opacity-0 dark:opacity-70"
          )}
          style={{
            background: `radial-gradient(circle, ${defaultColor}, transparent 70%)`,
            animationDuration: speed,
          }}
        />

        <div
          className={cn(
            "absolute w-[50px] h-[2px] top-0 left-1/2 -translate-x-1/2 rounded-full animate-star-movement-top z-0",
            "opacity-0 dark:opacity-70"
          )}
          style={{
            background: `radial-gradient(circle, ${defaultColor}, transparent 70%)`,
            animationDuration: speed,
          }}
        />

        <div
          className={cn(
            "relative z-10 text-foreground text-center text-base rounded-[20px] bg-transparent",
            // keep visual layering but allow inner button surface to provide background
            // exact thin border and dark fallback
            "border-[1px] border-[hsl(0_0%_91.34%)] dark:border-[rgba(255,255,255,0.06)]"
          )}
        >
          {children}
        </div>
      </Component>
    );
  }
);

StarBorder.displayName = "StarBorder";

export { StarBorder };
export default StarBorder;

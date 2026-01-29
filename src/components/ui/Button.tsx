import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          {
            "bg-rose-400 text-white hover:bg-rose-500 shadow-lg shadow-rose-200 hover:shadow-rose-300 hover:-translate-y-0.5": variant === "primary",
            "bg-white/80 backdrop-blur-sm text-rose-600 hover:bg-white border border-rose-100 shadow-sm hover:shadow-md": variant === "secondary",
            "border-2 border-rose-400 text-rose-500 hover:bg-rose-50": variant === "outline",
            "text-rose-600 hover:bg-rose-50/50": variant === "ghost",
            
            "px-4 py-2 text-sm": size === "sm",
            "px-6 py-3 text-base": size === "md",
            "px-8 py-4 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };

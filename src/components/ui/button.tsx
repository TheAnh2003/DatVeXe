"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#10223D_0%,#0D6EFD_58%,#13B5C8_100%)] text-white shadow-[0_18px_42px_rgba(13,110,253,0.24)] hover:translate-y-[-1px] hover:shadow-[0_22px_48px_rgba(13,110,253,0.3)]",
  secondary:
    "border border-slate-200/90 bg-white/90 text-ink shadow-[0_10px_28px_rgba(15,23,42,0.06)] hover:border-ocean/30 hover:bg-white hover:text-ocean",
  ghost: "bg-transparent text-slate-600 hover:bg-white/80 hover:text-ink",
  danger: "bg-danger text-white shadow-[0_16px_36px_rgba(201,65,45,0.22)] hover:bg-[#b23d2b]"
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-6 text-[15px]"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);

Button.displayName = "Button";

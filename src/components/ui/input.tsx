import * as React from "react";
import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-[20px] border border-slate-200/90 bg-white/90 px-4 text-sm text-ink outline-none shadow-[0_10px_24px_rgba(15,23,42,0.04)] transition placeholder:text-slate-400 focus:border-ocean/40 focus:bg-white focus:ring-4 focus:ring-ocean/10",
        className
      )}
      {...props}
    />
  );
}

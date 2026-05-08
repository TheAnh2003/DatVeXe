import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
};

const styles = {
  default: "bg-ocean/10 text-ocean",
  success: "bg-success/10 text-success",
  warning: "bg-accent/10 text-accent",
  danger: "bg-danger/10 text-danger"
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-medium", styles[variant], className)}>
      {children}
    </span>
  );
}

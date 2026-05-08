import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

export function Card({ className, children }: CardProps) {
  return <div className={cn("surface-panel rounded-[30px] p-6", className)}>{children}</div>;
}

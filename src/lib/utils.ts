import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDateTime(value: Date | string) {
  return format(new Date(value), "dd/MM/yyyy - HH:mm");
}

export function formatDate(value: Date | string) {
  return format(new Date(value), "dd/MM/yyyy");
}

export function generateCode(prefix: string) {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${random}`;
}

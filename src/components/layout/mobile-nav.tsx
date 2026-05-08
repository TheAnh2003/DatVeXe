"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type MobileNavProps = {
  navItems: { href: string; label: string }[];
  isAdmin: boolean;
  isDriver: boolean;
  userName?: string;
  dashboardPath?: string;
};

export function MobileNav({ navItems, isAdmin, isDriver, userName, dashboardPath = "/account" }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Mở menu"
        className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-white/70 bg-white/90 text-ink shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="surface-panel absolute inset-x-4 top-[5.25rem] rounded-[28px] p-5">
          <div className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {isAdmin || isDriver ? (
              <Link
                href={isAdmin ? "/admin" : "/driver"}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                <LayoutDashboard className="h-4 w-4" />
                {isAdmin ? "Admin dashboard" : "Tài xế dashboard"}
              </Link>
            ) : null}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            {userName ? (
              <Link href={dashboardPath} onClick={() => setOpen(false)}>
                <Button className="w-full">{userName}</Button>
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    Đăng nhập
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setOpen(false)}>
                  <Button className="w-full">Đăng ký</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

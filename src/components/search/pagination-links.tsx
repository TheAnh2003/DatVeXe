"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PaginationLinks({ page, totalPages }: { page: number; totalPages: number }) {
  const params = useSearchParams();

  const buildHref = (target: number) => {
    const next = new URLSearchParams(params.toString());
    next.set("page", String(target));
    return `/search?${next.toString()}`;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between rounded-[28px] bg-white/80 p-4 shadow-soft">
      <p className="text-sm text-slate-600">
        Trang {page}/{totalPages}
      </p>
      <div className="flex gap-3">
        <Link href={buildHref(Math.max(1, page - 1))}>
          <Button variant="secondary" disabled={page <= 1}>
            Trang trước
          </Button>
        </Link>
        <Link href={buildHref(Math.min(totalPages, page + 1))}>
          <Button disabled={page >= totalPages}>Trang sau</Button>
        </Link>
      </div>
    </div>
  );
}

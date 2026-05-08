"use client";

import { useEffect } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <Card className="text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-danger">Error state</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-ink">Đã xảy ra lỗi ngoài ý muốn</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">Bạn có thể thử tải lại thao tác hoặc quay lại trang trước.</p>
        <div className="mt-6">
          <Button onClick={reset}>Thử lại</Button>
        </div>
      </Card>
    </PageShell>
  );
}

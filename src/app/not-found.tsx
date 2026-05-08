import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageShell>
      <Card className="text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-ocean">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-ink">Không tìm thấy nội dung</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">Trang bạn truy cập không tồn tại hoặc đã được di chuyển.</p>
        <Link href="/" className="mt-6 inline-block">
          <Button>Quay về trang chủ</Button>
        </Link>
      </Card>
    </PageShell>
  );
}

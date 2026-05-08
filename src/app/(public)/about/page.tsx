import { prisma } from "@/lib/prisma";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default async function AboutPage() {
  const about = await prisma.contentBlock.findUnique({ where: { key: "about" } });

  return (
    <PageShell>
      <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
        <Card className="bg-[linear-gradient(135deg,#10223D_0%,#0D6EFD_62%,#13B5C8_100%)] text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Về chúng tôi</p>
          <h1 className="mt-4 font-display text-5xl font-semibold">{about?.title || "LuxRide"}</h1>
          <p className="mt-5 text-lg leading-8 text-white/80">{about?.subtitle}</p>
        </Card>
        <Card>
          <h2 className="font-display text-3xl font-semibold text-ink">Tầm nhìn sản phẩm</h2>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            {about?.description} Website này được thiết kế để vừa đóng vai trò sản phẩm demo cao cấp, vừa đủ cấu trúc để tiếp tục mở rộng cho doanh nghiệp vận tải thật.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["UI/UX premium", "Auth phân quyền", "Prisma + seed data", "Admin CRUD mở rộng"].map((item) => (
              <div key={item} className="rounded-[24px] bg-slate-50 p-4 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

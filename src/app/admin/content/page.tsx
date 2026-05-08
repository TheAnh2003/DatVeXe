import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { ContentUpdateForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";

export default async function AdminContentPage() {
  const blocks = await prisma.contentBlock.findMany({ orderBy: { key: "asc" } });

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="font-display text-4xl font-semibold text-ink">Quản lý banner và nội dung trang chủ</h1>
        {blocks.map((block) => (
          <Card key={block.id}>
            <p className="text-xs uppercase tracking-[0.22em] text-ocean">{block.key}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">{block.title}</h2>
            <div className="mt-5">
              <ContentUpdateForm block={block} />
            </div>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}

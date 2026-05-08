import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { DriverCreateForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";

export default async function AdminDriversPage() {
  const drivers = await prisma.driver.findMany({
    include: { user: true, _count: { select: { assignments: true } } },
    orderBy: { createdAt: "desc" }
  });

  return (
    <AdminShell>
      <div className="space-y-6">
        <Card>
          <h1 className="font-display text-3xl font-semibold text-ink">Thêm tài xế</h1>
          <div className="mt-5">
            <DriverCreateForm />
          </div>
        </Card>
        <DataTable headers={["Tài xế", "Email đăng nhập", "Kinh nghiệm", "Đánh giá", "Đơn được giao"]}>
          {drivers.map((driver) => (
            <tr key={driver.id}>
              <td className="px-5 py-4 font-medium text-ink">
                <p>{driver.fullName}</p>
                <p className="text-slate-500">{driver.phone}</p>
              </td>
              <td className="px-5 py-4 text-slate-600">{driver.user.email}</td>
              <td className="px-5 py-4 text-slate-600">{driver.experience} năm</td>
              <td className="px-5 py-4 text-slate-600">{driver.rating.toFixed(1)}</td>
              <td className="px-5 py-4 text-slate-600">{driver._count.assignments}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </AdminShell>
  );
}

import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { RouteCreateForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { formatCurrency } from "@/lib/utils";

export default async function AdminRoutesPage() {
  const routes = await prisma.route.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <div className="space-y-6">
        <Card>
          <h1 className="font-display text-3xl font-semibold text-ink">Thêm tuyến đường</h1>
          <div className="mt-5">
            <RouteCreateForm />
          </div>
        </Card>
        <DataTable headers={["Mã tuyến", "Lộ trình", "Quãng đường", "Giá ghép", "Giá bao xe"]}>
          {routes.map((route) => (
            <tr key={route.id}>
              <td className="px-5 py-4 font-medium text-ink">{route.code}</td>
              <td className="px-5 py-4 text-slate-600">{route.origin} → {route.destination}</td>
              <td className="px-5 py-4 text-slate-600">
                {route.distanceKm} km • {route.durationText}
              </td>
              <td className="px-5 py-4 text-slate-600">{formatCurrency(route.sharedBaseFare)}</td>
              <td className="px-5 py-4 text-slate-600">{formatCurrency(route.privateBaseFare)}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </AdminShell>
  );
}

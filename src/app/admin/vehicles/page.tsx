import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { VehicleCreateForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <div className="space-y-6">
        <Card>
          <h1 className="font-display text-3xl font-semibold text-ink">Thêm xe</h1>
          <div className="mt-5">
            <VehicleCreateForm />
          </div>
        </Card>
        <DataTable headers={["Xe", "Loại", "Số ghế", "Biển số", "Trạng thái"]}>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.id}>
              <td className="px-5 py-4 font-medium text-ink">{vehicle.brand} {vehicle.model}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.type}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.seatCount}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.licensePlate}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.isActive ? "Hoạt động" : "Ngừng hoạt động"}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </AdminShell>
  );
}

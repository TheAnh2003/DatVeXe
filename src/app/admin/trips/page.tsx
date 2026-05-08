import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { TripCreateForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default async function AdminTripsPage() {
  const [trips, routes, drivers, vehicles] = await Promise.all([
    prisma.trip.findMany({
      include: { route: true, driver: true, vehicle: true },
      orderBy: { departureTime: "asc" }
    }),
    prisma.route.findMany({ orderBy: { origin: "asc" } }),
    prisma.driver.findMany({ orderBy: { fullName: "asc" } }),
    prisma.vehicle.findMany({ orderBy: { brand: "asc" } })
  ]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <Card>
          <h1 className="font-display text-3xl font-semibold text-ink">Thêm chuyến xe</h1>
          <div className="mt-5">
            <TripCreateForm routes={routes} drivers={drivers} vehicles={vehicles} />
          </div>
        </Card>
        <DataTable headers={["Mã chuyến", "Lộ trình", "Khởi hành", "Tài xế / xe", "Giá", "Chỗ còn"]}>
          {trips.map((trip) => (
            <tr key={trip.id}>
              <td className="px-5 py-4 font-medium text-ink">{trip.code}</td>
              <td className="px-5 py-4 text-slate-600">{trip.route.origin} → {trip.route.destination}</td>
              <td className="px-5 py-4 text-slate-600">{formatDateTime(trip.departureTime)}</td>
              <td className="px-5 py-4 text-slate-600">
                <p>{trip.driver.fullName}</p>
                <p>
                  {trip.vehicle.brand} {trip.vehicle.model}
                </p>
              </td>
              <td className="px-5 py-4 text-slate-600">
                <p>{formatCurrency(trip.seatPrice)}</p>
                <p>{formatCurrency(trip.privatePrice)}</p>
              </td>
              <td className="px-5 py-4 text-slate-600">{trip.seatsAvailable}</td>
            </tr>
          ))}
        </DataTable>
      </div>
    </AdminShell>
  );
}

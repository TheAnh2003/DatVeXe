import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookingStatusMap, bookingTypeMap } from "@/lib/constants";
import { formatDateTime, formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default async function HistoryPage() {
  const session = await requireAuth();
  const bookings = await prisma.booking.findMany({
    where: { userId: session.userId },
    include: { trip: { include: { route: true, vehicle: true } } },
    orderBy: { createdAt: "desc" }
  });

  return (
    <PageShell>
      <Card>
        <h1 className="font-display text-4xl font-semibold text-ink">Lịch sử chuyến đi</h1>
        <p className="mt-3 text-sm text-slate-600">Theo dõi toàn bộ booking đã phát sinh, trạng thái xử lý và dữ liệu chuyến xe đã chọn.</p>
        <div className="mt-8 space-y-4">
          {bookings.length ? (
            bookings.map((booking) => (
              <div key={booking.id} className="rounded-[28px] bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{booking.bookingCode}</p>
                    <h3 className="mt-2 text-lg font-semibold text-ink">
                      {booking.trip.route.origin} → {booking.trip.route.destination}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{formatDateTime(booking.travelDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Chi phí</p>
                    <p className="mt-2 text-xl font-semibold text-ocean">{formatCurrency(booking.finalPrice)}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Loại dịch vụ</p>
                    <p className="mt-1 text-sm font-medium text-ink">{bookingTypeMap[booking.bookingType] || booking.bookingType}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Trạng thái</p>
                    <p className="mt-1 text-sm font-medium text-ink">{bookingStatusMap[booking.status] || booking.status}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Phương tiện</p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {booking.trip.vehicle.brand} {booking.trip.vehicle.model}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <EmptyState />
          )}
        </div>
      </Card>
    </PageShell>
  );
}

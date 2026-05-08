import { Activity, CalendarClock, CircleDollarSign, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { bookingStatusMap, paymentStatusMap } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const [users, trips, bookings, routes] = await Promise.all([
    prisma.user.count(),
    prisma.trip.count(),
    prisma.booking.count(),
    prisma.route.count()
  ]);

  const revenue = await prisma.booking.aggregate({
    _sum: { finalPrice: true },
    where: { paymentStatus: "PAID" }
  });

  const bookingStatusStats = await prisma.booking.groupBy({
    by: ["status"],
    _count: { _all: true }
  });

  const recentBookings = await prisma.booking.findMany({
    include: { user: true, trip: { include: { route: true } } },
    orderBy: { createdAt: "desc" },
    take: 5
  });

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <Card className="bg-[linear-gradient(135deg,#10223D_0%,#0D6EFD_62%,#13B5C8_100%)] text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/65">Dashboard</p>
            <h1 className="mt-3 font-display text-4xl font-semibold">Tổng quan vận hành LuxRide</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
              Theo dõi booking, doanh thu mock, sức khỏe vận hành và các trạng thái đơn ngay trên một dashboard gọn, dễ đọc và đủ tốt để demo khách hàng.
            </p>
          </Card>

          <Card>
            <p className="text-xs uppercase tracking-[0.24em] text-ocean">Điểm nổi bật</p>
            <div className="mt-5 space-y-4">
              {[
                { icon: Users, label: "Người dùng", value: users.toString() },
                { icon: Activity, label: "Booking", value: bookings.toString() },
                { icon: CalendarClock, label: "Chuyến xe", value: trips.toString() },
                { icon: CircleDollarSign, label: "Doanh thu mock", value: formatCurrency(revenue._sum.finalPrice || 0) }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="text-lg font-semibold text-ink">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Người dùng", value: users.toString() },
            { label: "Chuyến xe", value: trips.toString() },
            { label: "Booking", value: bookings.toString() },
            { label: "Tuyến đường", value: routes.toString() }
          ].map((item) => (
            <Card key={item.label}>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
              <p className="mt-3 font-display text-4xl font-semibold text-ink">{item.value}</p>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
          <Card>
            <h2 className="font-display text-2xl font-semibold text-ink">Phân bổ trạng thái booking</h2>
            <div className="mt-6 space-y-4">
              {bookingStatusStats.map((item) => (
                <div key={item.status} className="rounded-[24px] bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-ink">{bookingStatusMap[item.status] || item.status}</p>
                    <p className="text-sm text-slate-500">{item._count._all} đơn</p>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-ocean"
                      style={{ width: `${Math.max(12, Math.min(100, (item._count._all / Math.max(bookings, 1)) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-2xl font-semibold text-ink">Booking gần đây</h2>
            <div className="mt-6 space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="rounded-[24px] bg-slate-50 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{booking.bookingCode}</p>
                      <p className="mt-2 text-lg font-semibold text-ink">{booking.user.fullName}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {booking.trip.route.origin} → {booking.trip.route.destination}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-ink">{formatCurrency(booking.finalPrice)}</p>
                      <p className="text-sm text-slate-500">{bookingStatusMap[booking.status] || booking.status}</p>
                      <p className="text-xs text-slate-400">{paymentStatusMap[booking.paymentStatus] || booking.paymentStatus}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}

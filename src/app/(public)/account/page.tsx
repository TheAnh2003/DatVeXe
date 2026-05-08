import { getCurrentUser, requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookingStatusMap, bookingTypeMap, paymentStatusMap } from "@/lib/constants";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { PageShell } from "@/components/layout/page-shell";
import { LogoutButton } from "@/components/layout/logout-button";
import { CancelBookingButton } from "@/components/account/cancel-booking-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ProfileForm } from "@/components/account/profile-form";

export default async function AccountPage() {
  const session = await requireAuth();
  const [user, bookings, notifications] = await Promise.all([
    getCurrentUser(),
    prisma.booking.findMany({
      where: { userId: session.userId },
      include: { trip: { include: { route: true } } },
      orderBy: { createdAt: "desc" }
    }),
    prisma.notification.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      take: 5
    })
  ]);

  if (!user) {
    return null;
  }

  const activeBookings = bookings.filter((booking) => booking.status !== "COMPLETED" && booking.status !== "CANCELLED").length;
  const paidBookings = bookings.filter((booking) => booking.paymentStatus === "PAID").length;

  return (
    <PageShell>
      <div className="grid gap-8 xl:grid-cols-[0.9fr,1.1fr]">
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-ocean">Hồ sơ cá nhân</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">{user.fullName}</h1>
          <p className="mt-2 text-sm text-slate-500">{user.email}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Đơn đang hoạt động</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{activeBookings}</p>
            </div>
            <div className="rounded-[24px] bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Đơn đã thanh toán</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{paidBookings}</p>
            </div>
          </div>

          <div className="mt-8">
            <ProfileForm user={user} />
          </div>
          <div className="mt-5">
            <LogoutButton />
          </div>
          <div className="mt-8 rounded-[24px] bg-slate-50 p-5">
            <p className="text-sm font-semibold text-ink">Thông báo gần đây</p>
            <div className="mt-4 space-y-3">
              {notifications.map((item) => (
                <div key={item.id} className="rounded-2xl bg-white p-4">
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.message}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-3xl font-semibold text-ink">Đơn đã đặt</h2>
          <div className="mt-6 space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{booking.bookingCode}</p>
                    <h3 className="mt-2 text-lg font-semibold text-ink">
                      {booking.trip.route.origin} → {booking.trip.route.destination}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{formatDateTime(booking.travelDate)}</p>
                  </div>
                  <Badge variant={booking.status === "CONFIRMED" || booking.status === "COMPLETED" ? "success" : booking.status === "CANCELLED" ? "danger" : "warning"}>
                    {bookingStatusMap[booking.status] || booking.status}
                  </Badge>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Loại chuyến</p>
                    <p className="mt-1 text-sm font-medium text-ink">{bookingTypeMap[booking.bookingType] || booking.bookingType}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Thanh toán</p>
                    <p className="mt-1 text-sm font-medium text-ink">{paymentStatusMap[booking.paymentStatus] || booking.paymentStatus}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tổng tiền</p>
                    <p className="mt-1 text-sm font-medium text-ink">{formatCurrency(booking.finalPrice)}</p>
                  </div>
                </div>
                {booking.status === "PENDING" || booking.status === "CONFIRMED" ? (
                  <div className="mt-4">
                    <CancelBookingButton bookingId={booking.id} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

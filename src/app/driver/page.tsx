import { CarFront, Clock3, MapPin, PhoneCall, Wallet } from "lucide-react";
import { requireDriver } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookingStatusMap, paymentStatusMap } from "@/lib/constants";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { PageShell } from "@/components/layout/page-shell";
import { LogoutButton } from "@/components/layout/logout-button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default async function DriverDashboardPage() {
  const session = await requireDriver();
  const driver = await prisma.driver.findUnique({
    where: { userId: session.userId },
    include: {
      user: true,
      assignments: {
        include: {
          trip: {
            include: {
              route: true,
              vehicle: true
            }
          },
          user: true
        },
        orderBy: { travelDate: "asc" }
      }
    }
  });

  if (!driver) {
    return (
      <PageShell>
        <EmptyState title="Chưa có hồ sơ tài xế" description="Tài khoản này chưa được admin gắn với hồ sơ tài xế." />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="grid gap-8 xl:grid-cols-[0.9fr,1.1fr]">
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-ocean">Tài xế dashboard</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">{driver.fullName}</h1>
          <p className="mt-2 text-sm text-slate-500">{driver.user.email}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Số chuyến được giao</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{driver.assignments.length}</p>
            </div>
            <div className="rounded-[24px] bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Đánh giá</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{driver.rating.toFixed(1)}</p>
            </div>
          </div>
          <div className="mt-6 rounded-[24px] bg-slate-50 p-5 text-sm text-slate-600">
            <p className="font-semibold text-ink">Quy trình nhận việc</p>
            <p className="mt-2">Admin sẽ xác nhận khách đã chuyển khoản hay chưa, kiểm tra thông tin booking, sau đó mới gán chuyến cho tài xế để bắt đầu phục vụ.</p>
          </div>
          <div className="mt-6">
            <LogoutButton />
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-3xl font-semibold text-ink">Danh sách chuyến được giao</h2>
          <div className="mt-6 space-y-4">
            {driver.assignments.length ? (
              driver.assignments.map((booking) => (
                <div key={booking.id} className="rounded-[28px] bg-slate-50 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{booking.bookingCode}</p>
                      <h3 className="mt-2 text-lg font-semibold text-ink">
                        {booking.trip.route.origin} → {booking.trip.route.destination}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">{bookingStatusMap[booking.status] || booking.status}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-semibold text-ink">{formatCurrency(booking.finalPrice)}</p>
                      <p className="text-slate-500">{paymentStatusMap[booking.paymentStatus] || booking.paymentStatus}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-white p-4">
                      <p className="mb-2 flex items-center gap-2 font-medium text-ink"><CarFront className="h-4 w-4 text-ocean" /> Thông tin chuyến</p>
                      <p className="text-sm text-slate-600">{booking.trip.vehicle.brand} {booking.trip.vehicle.model}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Clock3 className="h-4 w-4 text-ocean" /> {formatDateTime(booking.travelDate)}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><MapPin className="h-4 w-4 text-ocean" /> {booking.pickupAddress} → {booking.dropoffAddress}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4">
                      <p className="mb-2 flex items-center gap-2 font-medium text-ink"><PhoneCall className="h-4 w-4 text-ocean" /> Khách hàng</p>
                      <p className="text-sm text-slate-600">{booking.contactName}</p>
                      <p className="mt-1 text-sm text-slate-600">{booking.contactPhone}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Wallet className="h-4 w-4 text-ocean" /> {booking.paymentConfirmed ? "Admin đã xác nhận thanh toán" : "Chưa xác nhận thanh toán"}</p>
                    </div>
                  </div>

                  {booking.adminNote ? (
                    <div className="mt-4 rounded-2xl bg-ocean/10 p-4 text-sm text-slate-700">
                      Ghi chú từ admin: {booking.adminNote}
                    </div>
                  ) : null}
                </div>
              ))
            ) : (
              <EmptyState title="Chưa có chuyến được giao" description="Khi admin gán booking cho tài xế, danh sách chuyến sẽ hiển thị tại đây." />
            )}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

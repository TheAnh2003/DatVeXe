import { UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { bookingStatusMap, paymentStatusMap } from "@/lib/constants";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminCreateBookingForm, BookingWorkflowForm } from "@/components/admin/admin-forms";
import { Card } from "@/components/ui/card";

export default async function AdminBookingsPage() {
  const [bookings, drivers, users, trips] = await Promise.all([
    prisma.booking.findMany({
      include: {
        user: true,
        trip: { include: { route: true } },
        assignedDriver: true
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.driver.findMany({
      orderBy: { fullName: "asc" },
      select: { id: true, fullName: true }
    }),
    prisma.user.findMany({
      where: { role: UserRole.USER },
      orderBy: { createdAt: "desc" },
      select: { id: true, fullName: true, phone: true, email: true }
    }),
    prisma.trip.findMany({
      include: { route: true },
      where: { status: { not: "Ngừng hoạt động" } },
      orderBy: { departureTime: "asc" }
    })
  ]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-4xl font-semibold text-ink">Quản lý đơn đặt xe</h1>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Admin có thể tạo booking thay khách hàng, xác nhận thanh toán, kiểm tra thông tin và gán tài xế để vận hành
            trơn tru theo đúng quy trình.
          </p>
        </div>

        <Card className="bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.12),_rgba(255,255,255,1)_45%)]">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Admin thao tác trực tiếp</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">Tạo booking cho khách hàng</h2>
              <p className="mt-2 text-sm text-slate-600">
                Dùng khi khách gọi hotline, nhắn Zalo hoặc được nội bộ nhập đơn hộ. Tài xế không tự đặt chuyến trên hệ
                thống.
              </p>
            </div>
            <AdminCreateBookingForm
              users={users}
              trips={trips.map((trip) => ({
                id: trip.id,
                code: trip.code,
                routeLabel: `${trip.route.origin} → ${trip.route.destination}`,
                departureTime: new Date(trip.departureTime).toISOString().slice(0, 16),
                seatPrice: trip.seatPrice,
                privatePrice: trip.privatePrice
              }))}
            />
          </div>
        </Card>

        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id}>
              <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{booking.bookingCode}</p>
                  <h2 className="mt-2 text-xl font-semibold text-ink">
                    {booking.trip.route.origin} → {booking.trip.route.destination}
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Khách hàng</p>
                      <p className="mt-2 font-medium text-ink">{booking.user.fullName}</p>
                      <p className="text-sm text-slate-500">{booking.contactPhone}</p>
                      <p className="text-sm text-slate-500">{booking.user.email}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Ngày đi</p>
                      <p className="mt-2 font-medium text-ink">{formatDateTime(booking.travelDate)}</p>
                      <p className="text-sm text-slate-500">{formatCurrency(booking.finalPrice)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Thanh toán</p>
                      <p className="mt-2 font-medium text-ink">{paymentStatusMap[booking.paymentStatus] || booking.paymentStatus}</p>
                      <p className="text-sm text-slate-500">
                        {booking.paymentConfirmed ? "Admin đã xác nhận chuyển khoản" : "Chưa xác nhận chuyển khoản"}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tài xế hiện tại</p>
                      <p className="mt-2 font-medium text-ink">{booking.assignedDriver?.fullName || "Chưa gán tài xế"}</p>
                      <p className="text-sm text-slate-500">{bookingStatusMap[booking.status] || booking.status}</p>
                    </div>
                  </div>
                  {booking.note ? (
                    <div className="mt-4 rounded-2xl bg-accent/10 p-4 text-sm text-slate-700">Ghi chú khách hàng: {booking.note}</div>
                  ) : null}
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-ink">Xử lý admin và gán tài xế</h3>
                  <BookingWorkflowForm
                    bookingId={booking.id}
                    status={booking.status}
                    paymentStatus={booking.paymentStatus}
                    paymentConfirmed={booking.paymentConfirmed}
                    customerVerified={booking.customerVerified}
                    assignedDriverId={booking.assignedDriverId}
                    adminNote={booking.adminNote}
                    drivers={drivers}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

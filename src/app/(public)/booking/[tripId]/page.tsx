import { notFound } from "next/navigation";
import { BadgeCheck, CalendarClock, ShieldCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getTripById } from "@/lib/services/trip-service";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { BookingForm } from "@/components/booking/booking-form";

export default async function BookingPage({ params }: { params: Promise<{ tripId: string }> }) {
  const user = await getCurrentUser();
  const { tripId } = await params;
  const trip = await getTripById(tripId);

  if (!trip) {
    notFound();
  }

  return (
    <PageShell>
      <div className="grid gap-8 xl:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <h1 className="font-display text-4xl font-semibold text-ink">Xác nhận đặt chuyến</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Hoàn tất thông tin đặt xe ghép hoặc bao xe. Hệ thống sẽ lưu đơn vào database và khởi tạo trạng thái theo quy
            trình vận hành.
          </p>
          {!user ? (
            <div className="mt-6 rounded-[24px] bg-accent/10 p-4 text-sm text-accent">
              Bạn chưa đăng nhập. Vẫn có thể xem trang, nhưng cần đăng nhập để gửi booking thành công.
            </div>
          ) : null}
          {user?.role === "DRIVER" ? (
            <div className="mt-6 rounded-[24px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Tài khoản tài xế không thể tự đặt xe. Nếu cần tạo booking cho khách, vui lòng liên hệ admin để xử lý.
            </div>
          ) : null}
          <div className="mt-8">
            {user?.role === "DRIVER" ? null : (
              <BookingForm
                tripId={trip.id}
                defaultDate={new Date(trip.departureTime).toISOString().slice(0, 16)}
                seatPrice={trip.seatPrice}
                privatePrice={trip.privatePrice}
                defaultContactName={user?.fullName}
                defaultContactPhone={user?.phone}
              />
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="h-fit">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tóm tắt chuyến</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">
              {trip.route.origin} → {trip.route.destination}
            </h2>
            <div className="mt-6 space-y-4 rounded-[24px] bg-slate-50 p-5 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Mã chuyến</span>
                <span className="font-semibold text-ink">{trip.code}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Khởi hành</span>
                <span className="font-semibold text-ink">{formatDateTime(trip.departureTime)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Xe</span>
                <span className="font-semibold text-ink">
                  {trip.vehicle.brand} {trip.vehicle.model}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Ghế còn lại</span>
                <span className="font-semibold text-ink">{trip.seatsAvailable}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Giá xe ghép</span>
                <span className="font-semibold text-ink">{formatCurrency(trip.seatPrice)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Giá bao xe</span>
                <span className="font-semibold text-ink">{formatCurrency(trip.privatePrice)}</span>
              </div>
            </div>
          </Card>

          <Card className="bg-ink text-white">
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-cyan" />
                <div>
                  <p className="font-semibold">Tài xế và phương tiện đã được gắn sẵn</p>
                  <p className="mt-1 text-white/75">Giúp khách hàng yên tâm hơn trước khi gửi yêu cầu đặt xe.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 text-cyan" />
                <div>
                  <p className="font-semibold">Theo dõi trạng thái booking</p>
                  <p className="mt-1 text-white/75">
                    Từ chờ xác nhận đến hoàn thành, mọi thay đổi đều được quản lý trong tài khoản.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-0.5 h-5 w-5 text-cyan" />
                <div>
                  <p className="font-semibold">Hủy linh hoạt</p>
                  <p className="mt-1 text-white/75">Khách có thể hủy đơn ở các trạng thái phù hợp ngay trên website.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

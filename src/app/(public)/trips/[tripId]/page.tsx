import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, CarFront, Clock3, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { getTripById } from "@/lib/services/trip-service";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function TripDetailsPage({ params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params;
  const trip = await getTripById(tripId);

  if (!trip) {
    notFound();
  }

  return (
    <PageShell>
      <div className="grid gap-8 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <Card className="bg-[linear-gradient(135deg,#10223D_0%,#0D6EFD_60%,#13B5C8_100%)] text-white">
            <Badge className="bg-white/15 text-white">{trip.vehicle.type}</Badge>
            <h1 className="mt-5 font-display text-4xl font-semibold">
              {trip.route.origin} → {trip.route.destination}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
              Chuyến xe chất lượng cao với quy trình xác nhận rõ ràng, hỗ trợ đón trả linh hoạt và cập nhật trạng thái booking liên tục.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-white/10 p-4">
                <Clock3 className="mb-3 h-5 w-5" />
                <p className="text-xs uppercase tracking-[0.22em] text-white/65">Giờ khởi hành</p>
                <p className="mt-2 text-lg font-semibold">{formatDateTime(trip.departureTime)}</p>
              </div>
              <div className="rounded-[24px] bg-white/10 p-4">
                <Users className="mb-3 h-5 w-5" />
                <p className="text-xs uppercase tracking-[0.22em] text-white/65">Số chỗ còn lại</p>
                <p className="mt-2 text-lg font-semibold">{trip.seatsAvailable} chỗ</p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-2xl font-semibold text-ink">Thông tin chuyến</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-slate-50 p-4">
                <MapPin className="mb-3 h-5 w-5 text-ocean" />
                <p className="text-sm font-semibold text-ink">Điểm đón</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{trip.pickupPoint}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 p-4">
                <MapPin className="mb-3 h-5 w-5 text-ocean" />
                <p className="text-sm font-semibold text-ink">Điểm trả</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{trip.dropoffPoint}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 p-4">
                <CarFront className="mb-3 h-5 w-5 text-ocean" />
                <p className="text-sm font-semibold text-ink">Xe phục vụ</p>
                <p className="mt-2 text-sm text-slate-600">
                  {trip.vehicle.brand} {trip.vehicle.model} • {trip.vehicle.licensePlate}
                </p>
                <p className="text-sm text-slate-500">{trip.vehicle.amenities}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 p-4">
                <ShieldCheck className="mb-3 h-5 w-5 text-ocean" />
                <p className="text-sm font-semibold text-ink">Tài xế</p>
                <p className="mt-2 text-sm text-slate-600">{trip.driver.fullName}</p>
                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <Star className="h-4 w-4 fill-accent text-accent" /> {trip.driver.rating.toFixed(1)} • {trip.driver.experience} năm kinh nghiệm
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-2xl font-semibold text-ink">Chính sách hủy chuyến</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
              <li>Hủy miễn phí trước giờ khởi hành 6 tiếng.</li>
              <li>Hủy trong vòng 6 tiếng có thể chịu phí 20% tùy trạng thái xác nhận tài xế.</li>
              <li>Thanh toán online được hoàn về trạng thái mock để dễ tích hợp cổng thanh toán thực tế.</li>
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Giá chuyến</p>
            <p className="mt-3 font-display text-4xl font-semibold text-ink">{formatCurrency(trip.seatPrice)}</p>
            <p className="mt-1 text-sm text-slate-500">Giá xe ghép / khách</p>
            <p className="mt-5 text-2xl font-semibold text-ocean">{formatCurrency(trip.privatePrice)}</p>
            <p className="text-sm text-slate-500">Giá bao xe riêng</p>
            <div className="mt-6 rounded-[24px] bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Thời lượng</span>
                <span className="font-semibold text-ink">{trip.route.durationText}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                <span>Lộ trình</span>
                <span className="font-semibold text-ink">
                  {trip.route.origin} → {trip.route.destination}
                </span>
              </div>
            </div>
            <Link href={`/booking/${trip.id}`} className="mt-6 block">
              <Button size="lg" className="w-full">
                Đặt xe ngay
              </Button>
            </Link>
          </Card>

          <Card>
            <h3 className="font-display text-2xl font-semibold text-ink">Điểm nổi bật</h3>
            <div className="mt-5 space-y-4">
              {[
                "Đón trả linh hoạt theo tuyến và điểm hẹn.",
                "Thông báo xác nhận booking sau khi gửi yêu cầu.",
                "Dễ dàng theo dõi đơn và xem lịch sử hành trình."
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-[24px] bg-slate-50 p-4">
                  <CalendarDays className="mt-0.5 h-5 w-5 text-success" />
                  <p className="text-sm leading-7 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

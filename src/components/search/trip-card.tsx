import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type TripCardProps = {
  trip: {
    id: string;
    code: string;
    departureTime: Date;
    seatPrice: number;
    privatePrice: number;
    seatsAvailable: number;
    pickupPoint: string;
    dropoffPoint: string;
    route: { origin: string; destination: string; durationText: string };
    vehicle: { type: string; seatCount: number };
    driver: { fullName: string; rating: number };
  };
};

export function TripCard({ trip }: TripCardProps) {
  return (
    <Card className="group overflow-hidden p-0 transition duration-300 hover:translate-y-[-2px] hover:shadow-[0_26px_70px_rgba(16,34,61,0.14)]">
      <div className="grid gap-0 xl:grid-cols-[1.12fr,0.88fr]">
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Badge>{trip.vehicle.type}</Badge>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-[1.9rem]">
                {trip.route.origin} <span className="text-ocean">→</span> {trip.route.destination}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{trip.code}</p>
            </div>
            <div className="hero-noise rounded-[26px] bg-[linear-gradient(135deg,#10223D_0%,#123a74_56%,#13B5C8_100%)] px-5 py-4 text-white shadow-[0_18px_42px_rgba(16,34,61,0.22)]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/70">Giá từ</p>
              <p className="mt-1 text-2xl font-semibold">{formatCurrency(trip.seatPrice)}</p>
              <p className="text-xs text-white/72">Bao xe {formatCurrency(trip.privatePrice)}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[26px] border border-slate-100 bg-slate-50/85 p-4">
              <Clock3 className="mb-3 h-5 w-5 text-ocean" />
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Khởi hành</p>
              <p className="mt-2 text-sm font-semibold text-ink">{formatDateTime(trip.departureTime)}</p>
              <p className="mt-1 text-sm text-slate-500">Dự kiến {trip.route.durationText}</p>
            </div>
            <div className="rounded-[26px] border border-slate-100 bg-slate-50/85 p-4">
              <Users className="mb-3 h-5 w-5 text-ocean" />
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Sức chứa</p>
              <p className="mt-2 text-sm font-semibold text-ink">
                Còn {trip.seatsAvailable}/{trip.vehicle.seatCount} chỗ
              </p>
              <p className="mt-1 text-sm text-slate-500">Phù hợp khách lẻ, gia đình và nhóm nhỏ</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 bg-[linear-gradient(180deg,rgba(244,247,251,0.72)_0%,rgba(255,255,255,0.96)_100%)] p-6 sm:p-7 xl:border-l xl:border-t-0">
          <div className="space-y-4">
            <div className="rounded-[26px] border border-white/90 bg-white/90 p-4 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
              <MapPin className="mb-3 h-5 w-5 text-ocean" />
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Đón / Trả</p>
              <p className="mt-2 text-sm font-semibold text-ink">{trip.pickupPoint}</p>
              <p className="text-sm text-slate-500">{trip.dropoffPoint}</p>
            </div>
            <div className="rounded-[26px] border border-white/90 bg-white/90 p-4 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
              <ShieldCheck className="mb-3 h-5 w-5 text-ocean" />
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tài xế phục vụ</p>
              <p className="mt-2 text-sm font-semibold text-ink">{trip.driver.fullName}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <Star className="h-4 w-4 fill-accent text-accent" /> {trip.driver.rating.toFixed(1)} đánh giá
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <p className="text-sm leading-7 text-slate-600">
              Hủy miễn phí trước 6 giờ. Mọi cập nhật xác nhận, thanh toán và gán tài xế được hiển thị ngay trong tài
              khoản.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <Link href={`/trips/${trip.id}`}>
                <Button variant="secondary" className="w-full">
                  Xem chi tiết
                </Button>
              </Link>
              <Link href={`/booking/${trip.id}`}>
                <Button className="w-full">
                  Đặt chuyến
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

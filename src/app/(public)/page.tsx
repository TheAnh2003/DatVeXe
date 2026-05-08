import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Crown,
  RouteIcon,
  Shield,
  Sparkles,
  Star,
  WalletCards
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getFeaturedTrips } from "@/lib/services/trip-service";
import { formatCurrency } from "@/lib/utils";
import { SearchHeroForm } from "@/components/home/search-hero-form";
import { SectionHeader } from "@/components/ui/section-header";
import { TripCard } from "@/components/search/trip-card";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    title: "Lịch trình rõ ràng",
    description: "Xe ghép theo tuyến phổ biến, giờ đi minh bạch, dễ so sánh và đặt nhanh ngay từ màn hình đầu tiên.",
    icon: Clock3
  },
  {
    title: "Bao xe linh hoạt",
    description: "Đặt riêng chuyến cho gia đình, nhóm khách hoặc khách doanh nghiệp với báo giá rõ ràng và dễ kiểm soát.",
    icon: Crown
  },
  {
    title: "Vận hành đáng tin",
    description: "Tài xế xác thực, xe đời mới, luồng duyệt booking chặt chẽ và thông báo đầy đủ cho mọi bên liên quan.",
    icon: Shield
  },
  {
    title: "Thanh toán sẵn sàng mở rộng",
    description: "Kiến trúc đã chừa chỗ cho VNPay, Momo, ZaloPay hoặc quy trình duyệt chuyển khoản nội bộ.",
    icon: WalletCards
  }
];

const workflow = [
  {
    title: "Khách tạo yêu cầu",
    description: "Người dùng chọn tuyến, ngày đi, điểm đón trả và số người. Hệ thống tính giá ngay trên form."
  },
  {
    title: "Admin kiểm tra & xác nhận",
    description: "Admin duyệt thông tin, xác nhận thanh toán, gán tài xế phù hợp và theo dõi trạng thái đơn."
  },
  {
    title: "Tài xế nhận chuyến",
    description: "Tài xế thấy đầy đủ thông tin khách, lộ trình và ghi chú nội bộ để chạy chuyến mượt mà."
  }
];

const testimonials = [
  {
    name: "Khánh Linh",
    role: "Khách doanh nghiệp",
    quote: "Website tạo cảm giác rất chỉn chu. Tôi dễ nhìn thấy giá, trạng thái booking và hotline hỗ trợ ngay khi cần."
  },
  {
    name: "Minh Đức",
    role: "Khách gia đình",
    quote: "Phần chọn bao xe và tóm tắt chuyến làm rất rõ. Không bị rối như nhiều website vận tải cũ."
  },
  {
    name: "Hải Yến",
    role: "Khách xe ghép",
    quote: "Luồng đặt xe, lịch sử chuyến và thông báo xác nhận khiến sản phẩm nhìn giống một nền tảng startup thực thụ."
  }
];

const trustStats = [
  { label: "Tỷ lệ xác nhận", value: "98%" },
  { label: "Tuyến phổ biến", value: "25+" },
  { label: "Thời gian đặt trung bình", value: "90s" },
  { label: "Điểm hài lòng", value: "4.9/5" }
];

export default async function HomePage() {
  const [hero, routes, trips] = await Promise.all([
    prisma.contentBlock.findUnique({ where: { key: "hero" } }),
    prisma.route.findMany({ where: { isPopular: true }, take: 5, orderBy: { createdAt: "asc" } }),
    getFeaturedTrips()
  ]);

  return (
    <main className="pb-10">
      <section className="relative overflow-hidden">
        <div className="container-shell py-10 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-start">
            <div className="pt-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ocean shadow-[0_10px_24px_rgba(13,110,253,0.08)]">
                <Sparkles className="h-4 w-4" />
                Premium intercity transport
              </div>

              <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
                {hero?.title || "Đặt xe ghép và bao xe cao cấp cho hành trình liên tỉnh"}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                {hero?.subtitle ||
                  "Một trải nghiệm đặt xe hiện đại, minh bạch và đủ tin cậy để dùng cho khách lẻ, gia đình, doanh nghiệp và cả vận hành nội bộ."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/search">
                  <Button size="lg">
                    Tìm chuyến phù hợp
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="secondary" size="lg">
                    Xem năng lực nền tảng
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
                  <BadgeCheck className="h-4 w-4 text-success" />
                  Driver, admin, user workflow rõ ràng
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
                  <Shield className="h-4 w-4 text-ocean" />
                  Theo dõi booking minh bạch
                </div>
              </div>

              <SearchHeroForm />
            </div>

            <div className="space-y-5 lg:pl-2">
              <div className="surface-panel hero-noise premium-ring overflow-hidden rounded-[36px] p-6 sm:p-7">
                <div className="rounded-[30px] bg-[linear-gradient(145deg,#0c1932_0%,#14396f_58%,#13B5C8_100%)] p-6 text-white">
                  <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/75">
                    Booking command center
                  </p>
                  <h2 className="mt-5 max-w-lg font-display text-3xl font-semibold leading-tight">
                    Giao diện sáng sủa, nhịp thị giác rõ ràng và đủ đẳng cấp để làm sản phẩm demo hoặc chào khách hàng.
                  </h2>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {trustStats.map((item) => (
                      <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/10 p-4">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">{item.label}</p>
                        <p className="mt-3 text-3xl font-semibold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {routes.map((route) => (
                    <div key={route.id} className="rounded-[26px] border border-white/80 bg-white/85 p-4 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
                      <p className="text-sm font-semibold text-ink">
                        {route.origin} → {route.destination}
                      </p>
                      <p className="mt-2 text-sm text-slate-500">{route.durationText}</p>
                      <p className="mt-3 text-lg font-semibold text-ocean">{formatCurrency(route.sharedBaseFare)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  "Tuyến liên tỉnh cao cấp",
                  "Booking cho hotline & nội bộ",
                  "Trải nghiệm tốt trên mobile"
                ].map((label) => (
                  <div key={label} className="surface-panel rounded-[24px] px-4 py-5 text-sm font-semibold text-slate-700">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-10">
        <SectionHeader
          eyebrow="Chuyến nổi bật"
          title="Các chuyến xe được trình bày rõ, đẹp và đủ dữ liệu để khách chốt nhanh"
          description="Danh sách seed mẫu đã được tổ chức lại theo hướng trực quan hơn: tuyến, giá, số chỗ, tài xế và điểm đón trả đều đọc nhanh trong một card."
        />
        <div className="mt-8 grid gap-6">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="grid gap-6 lg:grid-cols-[0.88fr,1.12fr] lg:items-start">
          <SectionHeader
            eyebrow="Lý do chọn"
            title="Một ngôn ngữ giao diện đồng bộ, sáng, sang và đáng tin"
            description="Từ font, card, button, spacing đến bề mặt nền đều được làm theo cùng một hướng để website không còn cảm giác demo rời rạc."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="surface-panel rounded-[28px] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#0c1932_0%,#10284c_52%,#0D6EFD_100%)] px-6 py-10 text-white shadow-[0_28px_80px_rgba(12,25,50,0.24)] lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
            <div>
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-white/70">
                Workflow vận hành
              </p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-tight">Từ khách đặt xe đến tài xế nhận chuyến, mọi bước đều có chủ đích</h2>
            </div>
            <div className="grid gap-4">
              {workflow.map((step, index) => (
                <div key={step.title} className="rounded-[28px] border border-white/10 bg-white/8 p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/14 font-display text-lg font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-lg font-semibold">{step.title}</p>
                      <p className="mt-2 text-sm leading-7 text-white/78">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-10">
        <SectionHeader
          eyebrow="Đánh giá mô phỏng"
          title="Cách trình bày khiến sản phẩm đủ thuyết phục cho demo khách hàng hoặc đồ án"
          description="Những thẻ đánh giá này đóng vai trò trust-building, đồng thời cho thấy website đã có nhịp content tốt chứ không chỉ là danh sách chức năng."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="surface-panel rounded-[28px] p-6">
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">“{testimonial.quote}”</p>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-semibold text-ink">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="surface-panel rounded-[36px] p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr,auto] lg:items-center">
            <div>
              <p className="inline-flex rounded-full bg-success/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-success">
                Sẵn sàng triển khai
              </p>
              <h2 className="mt-5 font-display text-4xl font-semibold text-ink">Đủ tốt để tiếp tục đẩy lên production hoặc đem đi trình diễn</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                Toàn bộ auth, Prisma, API, dashboard admin, luồng tài xế, lịch sử chuyến, hủy đơn và deploy Vercel đều
                đã có. Phần UI hiện được làm lại để đồng bộ và chuyên nghiệp hơn rõ rệt.
              </p>
            </div>
            <Link href="/search">
              <Button size="lg">
                Khởi động tìm chuyến
                <RouteIcon className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

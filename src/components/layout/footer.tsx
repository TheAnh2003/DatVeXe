import Link from "next/link";
import { CarFront, MapPinned, ShieldCheck, TimerReset } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

const trustItems = [
  { icon: TimerReset, label: "Xác nhận nhanh" },
  { icon: ShieldCheck, label: "Thông tin minh bạch" },
  { icon: MapPinned, label: "Phủ nhiều tuyến liên tỉnh" }
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/40 bg-[#0c1830] text-white">
      <div className="container-shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr,0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#13B5C8_0%,#0D6EFD_100%)] text-white shadow-[0_16px_36px_rgba(13,110,253,0.32)]">
                <CarFront className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold">{APP_NAME}</h3>
                <p className="text-xs uppercase tracking-[0.24em] text-white/45">Premium intercity booking</p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Nền tảng đặt xe ghép và bao xe cao cấp cho hành trình liên tỉnh, tối ưu đồng thời trải nghiệm khách hàng,
              khâu điều phối admin và vận hành cho tài xế.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {trustItems.map((item) => (
                <div key={item.label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">
                  <item.icon className="h-4 w-4 text-cyan" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">Điều hướng</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              <Link href="/search">Tìm chuyến</Link>
              <Link href="/about">Giới thiệu</Link>
              <Link href="/contact">Liên hệ</Link>
              <Link href="/history">Lịch sử đặt xe</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">Tài khoản & pháp lý</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              <Link href="/policies">Chính sách & hoàn tiền</Link>
              <Link href="/login">Đăng nhập</Link>
              <Link href="/register">Đăng ký</Link>
              <a href="tel:19001234">Hotline 1900 1234</a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-sm text-white/45">
          © {new Date().getFullYear()} {APP_NAME}. Thiết kế cho dịch vụ vận tải liên tỉnh cao cấp.
        </div>
      </div>
    </footer>
  );
}

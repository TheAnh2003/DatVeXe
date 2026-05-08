import Link from "next/link";
import { CarFront } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(13,110,253,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,138,61,0.16),transparent_30%)]" />
      <div className="container-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[24px] bg-ink text-white shadow-glow">
              <CarFront className="h-7 w-7" />
            </div>
            <h1 className="font-display text-5xl font-semibold leading-tight text-ink">{title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{subtitle}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Giá minh bạch", "Xác nhận nhanh", "Theo dõi đơn", "Giao diện tối ưu di động"].map((item) => (
                <div key={item} className="rounded-3xl border border-white/50 bg-white/60 px-5 py-4 text-sm font-medium text-slate-700 shadow-soft">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="glass-panel premium-ring rounded-[32px] p-6 sm:p-8">
          {children}
          <div className="mt-6 text-center text-xs text-slate-500">
            Quay về <Link href="/" className="font-semibold text-ocean">trang chủ</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

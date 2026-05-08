import Link from "next/link";
import { CarFront, LayoutDashboard, PhoneCall } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { getCurrentUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/layout/mobile-nav";

const navItems = [
  { href: "/search", label: "Tìm xe" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/contact", label: "Liên hệ" },
  { href: "/policies", label: "Chính sách" }
];

export async function Header() {
  const user = await getCurrentUser();
  const shortName = user?.fullName.split(" ").slice(-1)[0];
  const dashboardPath = user?.role === "ADMIN" ? "/admin" : user?.role === "DRIVER" ? "/driver" : "/account";

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-2xl">
      <div className="container-shell">
        <div className="relative flex h-20 items-center justify-between gap-6">
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />

          <Link href="/" className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#10223D_0%,#0D6EFD_64%,#13B5C8_100%)] text-white shadow-[0_16px_36px_rgba(13,110,253,0.24)]">
              <CarFront className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">{APP_NAME}</p>
              <p className="text-[11px] uppercase tracking-[0.26em] text-slate-400">Premium intercity booking</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:19001234"
              className="hidden items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_rgba(15,23,42,0.06)] sm:flex"
            >
              <PhoneCall className="h-4 w-4" />
              1900 1234
            </a>
            {user?.role === "ADMIN" || user?.role === "DRIVER" ? (
              <Link href={dashboardPath}>
                <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  {user?.role === "ADMIN" ? "Admin" : "Tài xế"}
                </Button>
              </Link>
            ) : null}
            {user ? (
              <Link href={dashboardPath}>
                <Button size="sm">{shortName}</Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Đăng nhập
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Đăng ký</Button>
                </Link>
              </div>
            )}
          </div>

          <MobileNav
            navItems={navItems}
            isAdmin={user?.role === "ADMIN"}
            isDriver={user?.role === "DRIVER"}
            userName={shortName}
            dashboardPath={dashboardPath}
          />
        </div>
      </div>
    </header>
  );
}

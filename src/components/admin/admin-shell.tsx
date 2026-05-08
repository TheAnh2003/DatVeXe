import Link from "next/link";
import { BarChart3, BusFront, ClipboardList, LayoutTemplate, Route, UserRound, Users, CarFront } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { LogoutButton } from "@/components/layout/logout-button";

const items = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/bookings", label: "Đơn đặt xe", icon: ClipboardList },
  { href: "/admin/trips", label: "Chuyến xe", icon: BusFront },
  { href: "/admin/routes", label: "Tuyến đường", icon: Route },
  { href: "/admin/vehicles", label: "Xe", icon: CarFront },
  { href: "/admin/drivers", label: "Tài xế", icon: UserRound },
  { href: "/admin/users", label: "Người dùng", icon: Users },
  { href: "/admin/content", label: "Nội dung", icon: LayoutTemplate }
];

export async function AdminShell({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <main className="container-shell py-8">
      <div className="grid gap-6 xl:grid-cols-[280px,1fr]">
        <aside className="glass-panel premium-ring h-fit rounded-[32px] p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-ocean">Admin panel</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">LuxRide CMS</h1>
          <div className="mt-6 space-y-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-ink"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <LogoutButton />
          </div>
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}

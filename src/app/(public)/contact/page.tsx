import { Mail, MapPin, PhoneCall } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <PageShell>
      <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
        <Card>
          <h1 className="font-display text-4xl font-semibold text-ink">Liên hệ với LuxRide</h1>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            Dùng cho demo công ty vận tải, startup mobility hoặc đồ án full-stack. Có thể thay bằng dữ liệu doanh nghiệp thật khi triển khai.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              { icon: PhoneCall, label: "Hotline", value: "1900 1234" },
              { icon: Mail, label: "Email", value: "hello@luxride.vn" },
              { icon: MapPin, label: "Văn phòng", value: "Quận 1, TP.HCM / Cầu Giấy, Hà Nội" }
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 rounded-[24px] bg-slate-50 p-5">
                <item.icon className="mt-1 h-5 w-5 text-ocean" />
                <div>
                  <p className="text-sm font-semibold text-ink">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-ink text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Business support</p>
          <h2 className="mt-4 font-display text-3xl font-semibold">Triển khai nhanh cho demo khách hàng hoặc đồ án tốt nghiệp</h2>
          <p className="mt-4 text-sm leading-8 text-white/75">
            Cấu trúc hiện tại đã có đủ frontend, backend, auth, database, seed và admin để tiếp tục mở rộng thành sản phẩm production thực tế.
          </p>
        </Card>
      </div>
    </PageShell>
  );
}

import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function PoliciesPage() {
  return (
    <PageShell>
      <Card>
        <h1 className="font-display text-4xl font-semibold text-ink">Chính sách, điều khoản và hoàn tiền</h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Điều khoản sử dụng",
              content: "Khách hàng cần cung cấp đúng thông tin liên hệ, điểm đón và điểm trả. Hệ thống có quyền từ chối các booking không hợp lệ hoặc thiếu dữ liệu."
            },
            {
              title: "Chính sách hủy / hoàn",
              content: "Booking hủy sớm được hỗ trợ tốt hơn. Phần thanh toán hiện ở trạng thái mock flow và có thể thay bằng cổng thanh toán nội địa thực tế."
            },
            {
              title: "Bảo mật dữ liệu",
              content: "Thông tin khách hàng được lưu trong database để phục vụ quản lý đơn, lịch sử chuyến và thông báo. Có thể tích hợp thêm mã hóa và audit log khi triển khai thật."
            }
          ].map((item) => (
            <div key={item.title} className="rounded-[28px] bg-slate-50 p-6">
              <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.content}</p>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}

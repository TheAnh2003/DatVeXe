"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, BadgeCheck, CreditCard, UserRound } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { bookingTypeMap, paymentMethods, paymentMethodMap } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

type BookingFormProps = {
  tripId: string;
  defaultDate: string;
  seatPrice: number;
  privatePrice: number;
  defaultContactName?: string;
  defaultContactPhone?: string;
};

export function BookingForm({
  tripId,
  defaultDate,
  seatPrice,
  privatePrice,
  defaultContactName = "",
  defaultContactPhone = ""
}: BookingFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    tripId,
    bookingType: "SHARED",
    passengerCount: 1,
    pickupAddress: "",
    dropoffAddress: "",
    note: "",
    paymentMethod: "BANK_TRANSFER",
    contactName: defaultContactName,
    contactPhone: defaultContactPhone,
    travelDate: defaultDate
  });

  const estimatedPrice = useMemo(
    () => (form.bookingType === "PRIVATE" ? privatePrice : form.passengerCount * seatPrice),
    [form.bookingType, form.passengerCount, privatePrice, seatPrice]
  );

  function validateForm() {
    const nextErrors: Record<string, string> = {};
    if (!form.contactName.trim()) nextErrors.contactName = "Vui lòng nhập người liên hệ";
    if (!form.contactPhone.trim() || form.contactPhone.trim().length < 9) nextErrors.contactPhone = "Số điện thoại chưa hợp lệ";
    if (!form.pickupAddress.trim()) nextErrors.pickupAddress = "Vui lòng nhập điểm đón";
    if (!form.dropoffAddress.trim()) nextErrors.dropoffAddress = "Vui lòng nhập điểm trả";
    if (!form.travelDate) nextErrors.travelDate = "Vui lòng chọn ngày đi";
    if (form.passengerCount < 1) nextErrors.passengerCount = "Số người tối thiểu là 1";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validateForm()) {
      toast.error("Vui lòng hoàn thiện thông tin bắt buộc");
      return;
    }

    startTransition(async () => {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();

      if (!response.ok) {
        toast.error(payload.message || "Không thể tạo đơn");
        return;
      }

      toast.success("Đặt chuyến thành công");
      router.push("/account");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Loại dịch vụ">
          <Select value={form.bookingType} onChange={(event) => setForm((prev) => ({ ...prev, bookingType: event.target.value }))}>
            <option value="SHARED">Xe ghép</option>
            <option value="PRIVATE">Bao xe riêng</option>
          </Select>
        </FormField>
        <FormField label="Ngày đi" error={errors.travelDate}>
          <Input type="datetime-local" value={form.travelDate} onChange={(event) => setForm((prev) => ({ ...prev, travelDate: event.target.value }))} />
        </FormField>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Người liên hệ" error={errors.contactName}>
          <Input value={form.contactName} onChange={(event) => setForm((prev) => ({ ...prev, contactName: event.target.value }))} placeholder="Nhập họ tên" />
        </FormField>
        <FormField label="Số điện thoại" error={errors.contactPhone}>
          <Input value={form.contactPhone} onChange={(event) => setForm((prev) => ({ ...prev, contactPhone: event.target.value }))} placeholder="Nhập số điện thoại" />
        </FormField>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Điểm đón" error={errors.pickupAddress}>
          <Input value={form.pickupAddress} onChange={(event) => setForm((prev) => ({ ...prev, pickupAddress: event.target.value }))} placeholder="Nhập địa chỉ đón chi tiết" />
        </FormField>
        <FormField label="Điểm trả" error={errors.dropoffAddress}>
          <Input value={form.dropoffAddress} onChange={(event) => setForm((prev) => ({ ...prev, dropoffAddress: event.target.value }))} placeholder="Nhập địa chỉ trả chi tiết" />
        </FormField>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Số người / ghế" error={errors.passengerCount}>
          <Input
            type="number"
            min={1}
            max={12}
            value={form.passengerCount}
            onChange={(event) => setForm((prev) => ({ ...prev, passengerCount: Number(event.target.value) }))}
          />
        </FormField>
        <FormField label="Phương thức thanh toán" hint="Đã có cấu trúc sẵn để tích hợp Momo, VNPay hoặc ZaloPay sau này.">
          <Select value={form.paymentMethod} onChange={(event) => setForm((prev) => ({ ...prev, paymentMethod: event.target.value }))}>
            {paymentMethods.map((method) => (
              <option key={method.value} value={method.value}>
                {method.label}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Ghi chú cho tài xế">
        <Textarea value={form.note} onChange={(event) => setForm((prev) => ({ ...prev, note: event.target.value }))} placeholder="Ví dụ: có trẻ nhỏ, cần ghế phụ, gọi trước 10 phút..." />
      </FormField>

      <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[28px] bg-slate-50 p-5 text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <BadgeCheck className="mt-0.5 h-5 w-5 text-success" />
            <div>
              <p className="font-semibold text-ink">Xác nhận nhanh trong tài khoản</p>
              <p className="mt-1">Sau khi gửi booking, bạn có thể theo dõi trạng thái, thanh toán và lịch sử chuyến ngay trên website.</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-accent" />
            <div>
              <p className="font-semibold text-ink">Linh hoạt xe ghép hoặc bao xe</p>
              <p className="mt-1">Giá được tính tự động theo loại chuyến và số hành khách để người dùng quyết định nhanh hơn.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] bg-ink p-5 text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/60">Tóm tắt đơn hàng</p>
          <div className="mt-4 space-y-3 text-sm text-white/80">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2"><UserRound className="h-4 w-4" /> Dịch vụ</span>
              <span>{bookingTypeMap[form.bookingType]}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Số hành khách</span>
              <span>{form.passengerCount} người</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> Thanh toán</span>
              <span>{paymentMethodMap[form.paymentMethod]}</span>
            </div>
          </div>
          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/60">Ước tính thanh toán</p>
            <p className="mt-2 font-display text-3xl font-semibold">{formatCurrency(estimatedPrice)}</p>
            <p className="mt-2 text-sm text-white/70">Giá cuối cùng sẽ được khóa tại thời điểm tạo đơn và cập nhật trạng thái thanh toán trong tài khoản.</p>
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Đang gửi yêu cầu..." : "Xác nhận đặt chuyến"}
      </Button>
    </form>
  );
}

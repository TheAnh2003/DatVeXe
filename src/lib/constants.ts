export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "LuxRide";
export const AUTH_COOKIE = "luxride_session";

export const bookingStatuses = [
  { value: "PENDING", label: "Chờ xác nhận" },
  { value: "CONFIRMED", label: "Đã xác nhận" },
  { value: "PICKING_UP", label: "Đang đón khách" },
  { value: "COMPLETED", label: "Hoàn thành" },
  { value: "CANCELLED", label: "Đã hủy" }
] as const;

export const bookingStatusMap = Object.fromEntries(
  bookingStatuses.map((item) => [item.value, item.label])
) as Record<string, string>;

export const paymentMethods = [
  { value: "CASH", label: "Tiền mặt" },
  { value: "BANK_TRANSFER", label: "Chuyển khoản" },
  { value: "MOMO", label: "Momo (mock)" },
  { value: "VNPAY", label: "VNPay (mock)" }
] as const;

export const paymentMethodMap = Object.fromEntries(
  paymentMethods.map((item) => [item.value, item.label])
) as Record<string, string>;

export const paymentStatusMap: Record<string, string> = {
  UNPAID: "Chưa thanh toán",
  PENDING: "Chờ thanh toán",
  PAID: "Đã thanh toán",
  REFUNDED: "Đã hoàn tiền"
};

export const bookingTypeMap: Record<string, string> = {
  SHARED: "Xe ghép",
  PRIVATE: "Bao xe riêng"
};

export const vehicleTypes = ["MPV cao cấp", "Limousine", "MPV", "SUV", "Sedan"] as const;

export const roleLabelMap: Record<string, string> = {
  USER: "Khách hàng",
  ADMIN: "Quản trị viên",
  DRIVER: "Tài xế"
};

import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Họ tên tối thiểu 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(9, "Số điện thoại không hợp lệ"),
  password: z
    .string()
    .min(8, "Mật khẩu tối thiểu 8 ký tự")
    .regex(/[A-Z]/, "Mật khẩu cần có ít nhất 1 chữ in hoa")
    .regex(/[0-9]/, "Mật khẩu cần có ít nhất 1 chữ số")
});

export const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu không hợp lệ")
});

export const bookingSchema = z.object({
  tripId: z.string().min(1),
  bookingType: z.enum(["SHARED", "PRIVATE"]),
  passengerCount: z.coerce.number().int().min(1).max(12),
  pickupAddress: z.string().min(5, "Vui lòng nhập điểm đón"),
  dropoffAddress: z.string().min(5, "Vui lòng nhập điểm trả"),
  note: z.string().max(300).optional().or(z.literal("")),
  paymentMethod: z.enum(["CASH", "BANK_TRANSFER", "MOMO", "VNPAY"]),
  contactName: z.string().min(2, "Vui lòng nhập người liên hệ"),
  contactPhone: z.string().min(9, "Số điện thoại không hợp lệ"),
  travelDate: z.string().min(1)
});

export const profileSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(9),
  avatar: z.string().url().optional().or(z.literal(""))
});

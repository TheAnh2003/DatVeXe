import { successResponse } from "@/lib/api";

export async function POST() {
  return successResponse({
    message: "Yêu cầu đã được ghi nhận. Trong bản production, bước này sẽ gửi email hoặc OTP."
  });
}

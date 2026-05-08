import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";
import { hashPassword } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ");
  }

  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) {
    return errorResponse("Email đã tồn tại");
  }

  const user = await prisma.user.create({
    data: {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      passwordHash: await hashPassword(parsed.data.password)
    }
  });

  return successResponse({ id: user.id, message: "Tạo tài khoản thành công" }, { status: 201 });
}

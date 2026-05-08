import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { AUTH_COOKIE } from "@/lib/constants";
import { comparePassword, createSessionToken } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/api";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Dữ liệu đăng nhập không hợp lệ");
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) {
    return errorResponse("Tài khoản không tồn tại", 401);
  }

  const isValid = await comparePassword(parsed.data.password, user.passwordHash);
  if (!isValid) {
    return errorResponse("Email hoặc mật khẩu không đúng", 401);
  }

  const token = await createSessionToken({
    userId: user.id,
    role: user.role,
    email: user.email,
    fullName: user.fullName
  });

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  const redirectTo =
    user.role === "ADMIN" ? "/admin" : user.role === "DRIVER" ? "/driver" : "/account";

  return successResponse({
    message: "Đăng nhập thành công",
    redirectTo
  });
}

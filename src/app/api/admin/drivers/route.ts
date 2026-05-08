import { UserRole } from "@prisma/client";
import { requireApiAdmin, hashPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }

  const body = await request.json();
  if (!body.fullName || !body.phone || !body.email || !body.password) {
    return errorResponse("Thiếu thông tin tài xế");
  }

  const existingUser = await prisma.user.findUnique({ where: { email: body.email } });
  if (existingUser) {
    return errorResponse("Email tài xế đã tồn tại");
  }

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        fullName: body.fullName,
        email: body.email,
        phone: body.phone,
        passwordHash: await hashPassword(body.password),
        role: UserRole.DRIVER,
        avatar: body.avatar || null
      }
    });

    const driver = await tx.driver.create({
      data: {
        userId: user.id,
        fullName: body.fullName,
        phone: body.phone,
        experience: Number(body.experience || 0),
        rating: Number(body.rating || 4.8),
        status: body.status || "Đang hoạt động",
        avatar: body.avatar || null
      }
    });

    return { user, driver };
  });

  return successResponse(result, { status: 201 });
}

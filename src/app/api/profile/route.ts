import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validators";
import { errorResponse, successResponse } from "@/lib/api";

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Chưa xác thực", 401);
  }

  const body = await request.json();
  const parsed = profileSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ");
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: parsed.data
  });

  return successResponse({ message: "Cập nhật thành công", user: updated });
}

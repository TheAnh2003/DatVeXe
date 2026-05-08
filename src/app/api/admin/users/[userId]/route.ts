import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function PATCH(request: Request, { params }: { params: Promise<{ userId: string }> }) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }
  const { userId } = await params;
  const { role } = await request.json();

  if (!["USER", "ADMIN"].includes(role)) {
    return errorResponse("Role không hợp lệ");
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { role }
  });

  return successResponse({ user });
}

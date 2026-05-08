import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }
  const body = await request.json();
  if (!body.brand || !body.model || !body.licensePlate) {
    return errorResponse("Thiếu thông tin xe");
  }

  const vehicle = await prisma.vehicle.create({
    data: {
      brand: body.brand,
      model: body.model,
      type: body.type,
      seatCount: Number(body.seatCount || 4),
      licensePlate: body.licensePlate,
      color: body.color || "",
      amenities: body.amenities || ""
    }
  });

  return successResponse({ vehicle }, { status: 201 });
}

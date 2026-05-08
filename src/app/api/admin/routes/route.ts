import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }
  const body = await request.json();
  if (!body.code || !body.origin || !body.destination) {
    return errorResponse("Thiếu thông tin tuyến");
  }

  const route = await prisma.route.create({
    data: {
      code: body.code,
      origin: body.origin,
      destination: body.destination,
      distanceKm: Number(body.distanceKm || 0),
      sharedBaseFare: Number(body.sharedBaseFare || 0),
      privateBaseFare: Number(body.privateBaseFare || 0),
      durationText: body.durationText || ""
    }
  });

  return successResponse({ route }, { status: 201 });
}

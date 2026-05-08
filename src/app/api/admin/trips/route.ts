import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }
  const body = await request.json();
  if (!body.code || !body.routeId || !body.driverId || !body.vehicleId || !body.departureTime) {
    return errorResponse("Thiếu thông tin chuyến");
  }

  const trip = await prisma.trip.create({
    data: {
      code: body.code,
      routeId: body.routeId,
      driverId: body.driverId,
      vehicleId: body.vehicleId,
      departureTime: new Date(body.departureTime),
      pickupPoint: body.pickupPoint,
      dropoffPoint: body.dropoffPoint,
      seatPrice: Number(body.seatPrice || 0),
      privatePrice: Number(body.privatePrice || 0),
      seatsAvailable: Number(body.seatsAvailable || 0),
      status: body.status || "Hoạt động"
    }
  });

  return successResponse({ trip }, { status: 201 });
}

import { BookingStatus } from "@prisma/client";
import { requireApiAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function PATCH(_request: Request, { params }: { params: Promise<{ bookingId: string }> }) {
  const session = await requireApiAuth();
  if (!session) {
    return errorResponse("Vui lòng đăng nhập", 401);
  }

  const { bookingId } = await params;
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking || booking.userId !== session.userId) {
    return errorResponse("Không tìm thấy booking", 404);
  }

  if (booking.status !== BookingStatus.PENDING && booking.status !== BookingStatus.CONFIRMED) {
    return errorResponse("Đơn hiện tại không thể hủy");
  }

  await prisma.booking.update({
    where: { id: booking.id },
    data: { status: BookingStatus.CANCELLED }
  });

  if (booking.bookingType === "SHARED") {
    await prisma.trip.update({
      where: { id: booking.tripId },
      data: {
        seatsAvailable: {
          increment: booking.passengerCount
        }
      }
    });
  }

  await prisma.notification.create({
    data: {
      userId: session.userId,
      title: "Booking đã được hủy",
      message: `Đơn ${booking.bookingCode} đã được hủy thành công trên hệ thống.`
    }
  });

  return successResponse({ message: "Đã hủy đơn" });
}

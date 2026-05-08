import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function PATCH(request: Request, { params }: { params: Promise<{ bookingId: string }> }) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }

  const { bookingId } = await params;
  const { status, paymentStatus, paymentConfirmed, customerVerified, assignedDriverId, adminNote } = await request.json();

  const booking = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status,
      paymentStatus,
      paymentConfirmed,
      customerVerified,
      assignedDriverId: assignedDriverId || null,
      assignedAt: assignedDriverId ? new Date() : null,
      adminNote: adminNote || null
    },
    include: {
      assignedDriver: {
        include: { user: true }
      }
    }
  });

  await prisma.notification.create({
    data: {
      userId: booking.userId,
      title: "Booking đã được admin cập nhật",
      message: `Đơn ${booking.bookingCode} hiện ở trạng thái ${status}. ${assignedDriverId ? "Admin đã gán tài xế cho chuyến của bạn." : ""}`
    }
  });

  if (booking.assignedDriver?.userId) {
    await prisma.notification.create({
      data: {
        userId: booking.assignedDriver.userId,
        title: "Bạn được giao chuyến mới",
        message: `Admin đã giao đơn ${booking.bookingCode} cho bạn. Hãy mở dashboard tài xế để xem thông tin khách hàng.`
      }
    });
  }

  return successResponse({ booking });
}

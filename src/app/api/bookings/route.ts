import { BookingType, PaymentStatus } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateCode } from "@/lib/utils";
import { bookingSchema } from "@/lib/validators";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Vui lòng đăng nhập để đặt chuyến", 401);
  }

  if (user.role === "DRIVER") {
    return errorResponse("TÃ i xáº¿ khÃ´ng thá»ƒ tá»± Ä‘áº·t xe trÃªn há»‡ thá»‘ng", 403);
  }

  const body = await request.json();
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Dữ liệu booking không hợp lệ");
  }

  const trip = await prisma.trip.findUnique({
    where: { id: parsed.data.tripId },
    include: { route: true }
  });

  if (!trip) {
    return errorResponse("Không tìm thấy chuyến");
  }

  if (parsed.data.bookingType === BookingType.SHARED && trip.seatsAvailable < parsed.data.passengerCount) {
    return errorResponse("Số ghế còn lại không đủ");
  }

  const finalPrice =
    parsed.data.bookingType === BookingType.PRIVATE ? trip.privatePrice : trip.seatPrice * parsed.data.passengerCount;

  const booking = await prisma.booking.create({
    data: {
      bookingCode: generateCode("BK-LUX"),
      userId: user.id,
      tripId: parsed.data.tripId,
      bookingType: parsed.data.bookingType,
      passengerCount: parsed.data.passengerCount,
      travelDate: new Date(parsed.data.travelDate),
      pickupAddress: parsed.data.pickupAddress,
      dropoffAddress: parsed.data.dropoffAddress,
      note: parsed.data.note || null,
      estimatedPrice: finalPrice,
      finalPrice,
      paymentMethod: parsed.data.paymentMethod,
      paymentStatus: parsed.data.paymentMethod === "CASH" ? PaymentStatus.UNPAID : PaymentStatus.PENDING,
      contactName: parsed.data.contactName,
      contactPhone: parsed.data.contactPhone
    }
  });

  if (parsed.data.bookingType === BookingType.SHARED) {
    await prisma.trip.update({
      where: { id: trip.id },
      data: {
        seatsAvailable: {
          decrement: parsed.data.passengerCount
        }
      }
    });
  }

  await prisma.notification.create({
    data: {
      userId: user.id,
      title: "Yêu cầu đặt xe đã được tạo",
      message: `Đơn ${booking.bookingCode} đang chờ xác nhận. Chúng tôi sẽ cập nhật trạng thái sớm nhất.`
    }
  });

  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true }
  });

  if (admins.length) {
    await prisma.notification.createMany({
      data: admins.map((admin) => ({
        userId: admin.id,
        title: "Có booking mới cần duyệt",
        message: `Khách hàng vừa tạo đơn ${booking.bookingCode}. Vui lòng kiểm tra thanh toán, xác minh thông tin và gán tài xế.`
      }))
    });
  }

  return successResponse({ message: "Đặt chuyến thành công", bookingId: booking.id }, { status: 201 });
}

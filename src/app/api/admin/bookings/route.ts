import { BookingType, PaymentMethod, PaymentStatus, UserRole } from "@prisma/client";
import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateCode } from "@/lib/utils";
import { bookingSchema } from "@/lib/validators";
import { errorResponse, successResponse } from "@/lib/api";

export async function POST(request: Request) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("KhÃ´ng cÃ³ quyá»n truy cáº­p", 401);
  }

  const body = await request.json();
  if (!body.userId) {
    return errorResponse("Vui lÃ²ng chá»n khÃ¡ch hÃ ng");
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message || "Dá»¯ liá»‡u booking khÃ´ng há»£p lá»‡");
  }

  const [customer, trip] = await Promise.all([
    prisma.user.findFirst({
      where: { id: body.userId, role: UserRole.USER },
      select: { id: true, fullName: true }
    }),
    prisma.trip.findUnique({
      where: { id: parsed.data.tripId },
      include: { route: true }
    })
  ]);

  if (!customer) {
    return errorResponse("KhÃ¡ch hÃ ng khÃ´ng há»£p lá»‡");
  }

  if (!trip) {
    return errorResponse("KhÃ´ng tÃ¬m tháº¥y chuyáº¿n");
  }

  if (parsed.data.bookingType === BookingType.SHARED && trip.seatsAvailable < parsed.data.passengerCount) {
    return errorResponse("Sá»‘ gháº¿ cÃ²n láº¡i khÃ´ng Ä‘á»§");
  }

  const finalPrice =
    parsed.data.bookingType === BookingType.PRIVATE ? trip.privatePrice : trip.seatPrice * parsed.data.passengerCount;

  const paymentMethod = parsed.data.paymentMethod as PaymentMethod;
  const paymentStatus = paymentMethod === PaymentMethod.CASH ? PaymentStatus.UNPAID : PaymentStatus.PENDING;

  const booking = await prisma.$transaction(async (tx) => {
    const created = await tx.booking.create({
      data: {
        bookingCode: generateCode("BK-LUX"),
        userId: customer.id,
        tripId: parsed.data.tripId,
        bookingType: parsed.data.bookingType,
        passengerCount: parsed.data.passengerCount,
        travelDate: new Date(parsed.data.travelDate),
        pickupAddress: parsed.data.pickupAddress,
        dropoffAddress: parsed.data.dropoffAddress,
        note: parsed.data.note || null,
        estimatedPrice: finalPrice,
        finalPrice,
        paymentMethod,
        paymentStatus,
        contactName: parsed.data.contactName,
        contactPhone: parsed.data.contactPhone,
        adminNote: `Admin táº¡o booking há»™ khÃ¡ch hÃ ng ${customer.fullName}.`
      }
    });

    if (parsed.data.bookingType === BookingType.SHARED) {
      await tx.trip.update({
        where: { id: trip.id },
        data: {
          seatsAvailable: {
            decrement: parsed.data.passengerCount
          }
        }
      });
    }

    return created;
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: customer.id,
        title: "Admin Ä‘Ã£ táº¡o booking cho báº¡n",
        message: `ÄÆ¡n ${booking.bookingCode} Ä‘Ã£ Ä‘Æ°á»£c khá»Ÿi táº¡o tá»« há»‡ thá»‘ng. Vui lÃ²ng kiá»ƒm tra láº¡i thÃ´ng tin vÃ  thanh toÃ¡n náº¿u cáº§n.`
      },
      {
        userId: session.userId,
        title: "ÄÃ£ táº¡o booking thay khÃ¡ch hÃ ng",
        message: `Booking ${booking.bookingCode} cho khÃ¡ch ${customer.fullName} Ä‘Ã£ Ä‘Æ°á»£c lÆ°u thÃ nh cÃ´ng.`
      }
    ]
  });

  return successResponse({ message: "Admin táº¡o booking thÃ nh cÃ´ng", bookingId: booking.id }, { status: 201 });
}

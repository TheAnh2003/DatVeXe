import { prisma } from "@/lib/prisma";
import { buildTripOrderBy, buildTripWhere } from "@/lib/query";

export async function getFeaturedTrips() {
  return prisma.trip.findMany({
    where: { status: "Hoạt động" },
    include: {
      route: true,
      driver: true,
      vehicle: true
    },
    orderBy: { departureTime: "asc" },
    take: 4
  });
}

export async function searchTrips(params: Record<string, string | string[] | undefined>) {
  const normalized = Object.fromEntries(
    Object.entries(params).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value])
  );
  const page = Number(normalized.page || "1");
  const limit = 6;
  const where = buildTripWhere(normalized);

  const [items, total] = await Promise.all([
    prisma.trip.findMany({
      where,
      include: {
        route: true,
        driver: true,
        vehicle: true,
        _count: {
          select: { bookings: true }
        }
      },
      orderBy: buildTripOrderBy(normalized.sort),
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.trip.count({ where })
  ]);

  return {
    items,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit))
  };
}

export async function getTripById(tripId: string) {
  return prisma.trip.findUnique({
    where: { id: tripId },
    include: {
      route: true,
      driver: true,
      vehicle: true,
      bookings: {
        orderBy: { createdAt: "desc" },
        take: 10
      }
    }
  });
}

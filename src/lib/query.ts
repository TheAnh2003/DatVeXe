import { Prisma } from "@prisma/client";

type SearchParams = {
  from?: string;
  to?: string;
  vehicleType?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
};

export function buildTripWhere(params: SearchParams): Prisma.TripWhereInput {
  const where: Prisma.TripWhereInput = {
    status: "Hoạt động"
  };

  if (params.from || params.to) {
    where.route = {
      origin: params.from ? { contains: params.from } : undefined,
      destination: params.to ? { contains: params.to } : undefined
    };
  }

  if (params.vehicleType) {
    where.vehicle = {
      type: params.vehicleType
    };
  }

  if (params.minPrice || params.maxPrice) {
    where.seatPrice = {
      gte: params.minPrice ? Number(params.minPrice) : undefined,
      lte: params.maxPrice ? Number(params.maxPrice) : undefined
    };
  }

  return where;
}

export function buildTripOrderBy(sort?: string): Prisma.TripOrderByWithRelationInput[] {
  switch (sort) {
    case "price_asc":
      return [{ seatPrice: "asc" }];
    case "price_desc":
      return [{ seatPrice: "desc" }];
    case "time_asc":
      return [{ departureTime: "asc" }];
    case "time_desc":
      return [{ departureTime: "desc" }];
    default:
      return [{ departureTime: "asc" }];
  }
}

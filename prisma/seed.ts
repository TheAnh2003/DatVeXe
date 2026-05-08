import {
  BookingStatus,
  BookingType,
  PaymentMethod,
  PaymentStatus,
  PrismaClient,
  UserRole
} from "@prisma/client";
import bcrypt from "bcryptjs";
import { addDays, setHours, setMinutes } from "date-fns";

const prisma = new PrismaClient();

function departure(dayOffset: number, hour: number, minute = 0) {
  return setMinutes(setHours(addDays(new Date(), dayOffset), hour), minute);
}

async function main() {
  await prisma.notification.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.route.deleteMany();
  await prisma.driver.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.contentBlock.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("Admin@123", 10);
  const userPassword = await bcrypt.hash("User@123", 10);
  const driverPassword = await bcrypt.hash("Driver@123", 10);

  const [admin, customer, driverUserOne, driverUserTwo, driverUserThree] = await Promise.all([
    prisma.user.create({
      data: {
        fullName: "Quản trị LuxRide",
        email: "admin@luxride.vn",
        phone: "0909000001",
        passwordHash: adminPassword,
        role: UserRole.ADMIN
      }
    }),
    prisma.user.create({
      data: {
        fullName: "Nguyễn Minh Anh",
        email: "user@luxride.vn",
        phone: "0909000002",
        passwordHash: userPassword,
        role: UserRole.USER
      }
    }),
    prisma.user.create({
      data: {
        fullName: "Trần Văn Kiên",
        email: "driver1@luxride.vn",
        phone: "0911111001",
        passwordHash: driverPassword,
        role: UserRole.DRIVER
      }
    }),
    prisma.user.create({
      data: {
        fullName: "Ngô Tuấn Anh",
        email: "driver2@luxride.vn",
        phone: "0911111002",
        passwordHash: driverPassword,
        role: UserRole.DRIVER
      }
    }),
    prisma.user.create({
      data: {
        fullName: "Lê Quốc Bảo",
        email: "driver3@luxride.vn",
        phone: "0911111003",
        passwordHash: driverPassword,
        role: UserRole.DRIVER
      }
    })
  ]);

  const routes = await Promise.all([
    prisma.route.create({ data: { code: "HN-TH", origin: "Hà Nội", destination: "Thanh Hóa", distanceKm: 155, sharedBaseFare: 230000, privateBaseFare: 1800000, durationText: "3h 15m", isPopular: true } }),
    prisma.route.create({ data: { code: "HN-NB", origin: "Hà Nội", destination: "Ninh Bình", distanceKm: 96, sharedBaseFare: 180000, privateBaseFare: 1300000, durationText: "2h 10m", isPopular: true } }),
    prisma.route.create({ data: { code: "HN-HP", origin: "Hà Nội", destination: "Hải Phòng", distanceKm: 120, sharedBaseFare: 210000, privateBaseFare: 1500000, durationText: "2h 20m", isPopular: true } }),
    prisma.route.create({ data: { code: "SG-VT", origin: "Sài Gòn", destination: "Vũng Tàu", distanceKm: 97, sharedBaseFare: 190000, privateBaseFare: 1400000, durationText: "2h 25m", isPopular: true } }),
    prisma.route.create({ data: { code: "SG-DL", origin: "Sài Gòn", destination: "Đà Lạt", distanceKm: 305, sharedBaseFare: 390000, privateBaseFare: 3200000, durationText: "6h 45m", isPopular: true } })
  ]);

  const drivers = await Promise.all([
    prisma.driver.create({
      data: {
        userId: driverUserOne.id,
        fullName: driverUserOne.fullName,
        phone: driverUserOne.phone,
        rating: 4.9,
        experience: 8,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
        status: "Đang hoạt động"
      }
    }),
    prisma.driver.create({
      data: {
        userId: driverUserTwo.id,
        fullName: driverUserTwo.fullName,
        phone: driverUserTwo.phone,
        rating: 4.8,
        experience: 6,
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
        status: "Đang hoạt động"
      }
    }),
    prisma.driver.create({
      data: {
        userId: driverUserThree.id,
        fullName: driverUserThree.fullName,
        phone: driverUserThree.phone,
        rating: 4.7,
        experience: 5,
        avatar: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=300&q=80",
        status: "Đang hoạt động"
      }
    })
  ]);

  const vehicles = await Promise.all([
    prisma.vehicle.create({ data: { brand: "Kia", model: "Carnival", type: "MPV cao cấp", seatCount: 7, licensePlate: "30K-888.88", color: "Đen ánh kim", amenities: "Wifi, Nước suối, Ghế ngả, Cổng sạc USB" } }),
    prisma.vehicle.create({ data: { brand: "Ford", model: "Transit Limousine", type: "Limousine", seatCount: 9, licensePlate: "30K-686.86", color: "Bạc", amenities: "Massage seat, Wifi, Màn hình riêng, Cổng sạc" } }),
    prisma.vehicle.create({ data: { brand: "Hyundai", model: "Custin", type: "MPV", seatCount: 7, licensePlate: "51K-909.09", color: "Xanh than", amenities: "Điều hòa 2 vùng, Cổng sạc, Ghế da" } })
  ]);

  const trips = await Promise.all([
    prisma.trip.create({
      data: {
        code: "TRIP-HNTH-001",
        routeId: routes[0].id,
        driverId: drivers[0].id,
        vehicleId: vehicles[1].id,
        departureTime: departure(1, 7, 30),
        pickupPoint: "Royal City, Thanh Xuân, Hà Nội",
        dropoffPoint: "Big C Thanh Hóa",
        seatPrice: 250000,
        privatePrice: 1900000,
        seatsAvailable: 6,
        status: "Hoạt động"
      }
    }),
    prisma.trip.create({
      data: {
        code: "TRIP-HNNB-001",
        routeId: routes[1].id,
        driverId: drivers[1].id,
        vehicleId: vehicles[0].id,
        departureTime: departure(1, 9, 0),
        pickupPoint: "Bến xe Mỹ Đình",
        dropoffPoint: "Tam Cốc, Ninh Bình",
        seatPrice: 190000,
        privatePrice: 1450000,
        seatsAvailable: 4,
        status: "Hoạt động"
      }
    }),
    prisma.trip.create({
      data: {
        code: "TRIP-HNHP-001",
        routeId: routes[2].id,
        driverId: drivers[2].id,
        vehicleId: vehicles[0].id,
        departureTime: departure(2, 14, 0),
        pickupPoint: "Cầu Giấy Center Point",
        dropoffPoint: "Vincom Hải Phòng",
        seatPrice: 220000,
        privatePrice: 1650000,
        seatsAvailable: 3,
        status: "Hoạt động"
      }
    }),
    prisma.trip.create({
      data: {
        code: "TRIP-SGVT-001",
        routeId: routes[3].id,
        driverId: drivers[1].id,
        vehicleId: vehicles[2].id,
        departureTime: departure(1, 8, 0),
        pickupPoint: "Quận 1, TP.HCM",
        dropoffPoint: "Bãi Sau, Vũng Tàu",
        seatPrice: 210000,
        privatePrice: 1500000,
        seatsAvailable: 5,
        status: "Hoạt động"
      }
    }),
    prisma.trip.create({
      data: {
        code: "TRIP-SGDL-001",
        routeId: routes[4].id,
        driverId: drivers[0].id,
        vehicleId: vehicles[1].id,
        departureTime: departure(3, 22, 0),
        pickupPoint: "Sân bay Tân Sơn Nhất",
        dropoffPoint: "Chợ Đà Lạt",
        seatPrice: 430000,
        privatePrice: 3400000,
        seatsAvailable: 7,
        status: "Hoạt động"
      }
    })
  ]);

  await prisma.contentBlock.createMany({
    data: [
      {
        key: "hero",
        title: "Đặt xe ghép và bao xe cao cấp trong vài phút",
        subtitle: "Tối ưu hành trình liên tỉnh bằng trải nghiệm đặt xe mượt, minh bạch giá và xác nhận nhanh.",
        description: "Phục vụ tuyến cố định, đón trả linh hoạt, theo dõi trạng thái đơn theo thời gian thực và sẵn sàng mở rộng tích hợp thanh toán nội địa.",
        ctaLabel: "Tìm chuyến ngay",
        ctaHref: "/search"
      },
      {
        key: "about",
        title: "LuxRide",
        subtitle: "Dịch vụ vận chuyển liên tỉnh hiện đại, đáng tin cậy và tập trung vào trải nghiệm.",
        description: "Đội xe cao cấp, tài xế được kiểm duyệt, quy trình vận hành rõ ràng và khả năng quản trị toàn diện cho doanh nghiệp vận tải.",
        ctaLabel: "Xem chính sách",
        ctaHref: "/policies"
      }
    ]
  });

  await prisma.booking.create({
    data: {
      bookingCode: "BK-LUX-1001",
      userId: customer.id,
      tripId: trips[0].id,
      bookingType: BookingType.SHARED,
      passengerCount: 2,
      travelDate: trips[0].departureTime,
      pickupAddress: "Royal City, Hà Nội",
      dropoffAddress: "Big C Thanh Hóa",
      note: "Gọi trước 10 phút",
      estimatedPrice: 500000,
      finalPrice: 500000,
      paymentMethod: PaymentMethod.BANK_TRANSFER,
      paymentStatus: PaymentStatus.PAID,
      paymentConfirmed: true,
      customerVerified: true,
      status: BookingStatus.CONFIRMED,
      contactName: customer.fullName,
      contactPhone: customer.phone,
      assignedDriverId: drivers[0].id,
      assignedAt: new Date(),
      adminNote: "Khách đã chuyển khoản và được admin xác minh. Giao tài xế Trần Văn Kiên tiếp nhận chuyến."
    }
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: customer.id,
        title: "Đặt xe thành công",
        message: "Đơn BK-LUX-1001 đã được admin xác nhận và gán cho tài xế. Bạn có thể theo dõi trạng thái trong tài khoản."
      },
      {
        userId: driverUserOne.id,
        title: "Bạn có chuyến xe mới",
        message: "Admin vừa giao booking BK-LUX-1001 cho bạn. Vào dashboard tài xế để xem thông tin khách hàng."
      }
    ]
  });

  console.log("Seed completed");
  console.log("Admin:", admin.email, " / Admin@123");
  console.log("User:", customer.email, " / User@123");
  console.log("Driver 1:", driverUserOne.email, " / Driver@123");
  console.log("Driver 2:", driverUserTwo.email, " / Driver@123");
  console.log("Driver 3:", driverUserThree.email, " / Driver@123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

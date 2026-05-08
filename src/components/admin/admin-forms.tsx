"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

async function submitJson(url: string, method: string, body: Record<string, unknown>) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload;
}

export function AdminCreateBookingForm({
  users,
  trips
}: {
  users: { id: string; fullName: string; phone: string; email: string }[];
  trips: { id: string; code: string; routeLabel: string; departureTime: string; seatPrice: number; privatePrice: number }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    userId: users[0]?.id || "",
    tripId: trips[0]?.id || "",
    bookingType: "SHARED",
    passengerCount: 1,
    pickupAddress: "",
    dropoffAddress: "",
    note: "",
    paymentMethod: "BANK_TRANSFER",
    contactName: users[0]?.fullName || "",
    contactPhone: users[0]?.phone || "",
    travelDate: trips[0]?.departureTime || ""
  });
  const [isPending, startTransition] = useTransition();

  function handleUserChange(userId: string) {
    const nextUser = users.find((user) => user.id === userId);
    setForm((prev) => ({
      ...prev,
      userId,
      contactName: nextUser?.fullName || prev.contactName,
      contactPhone: nextUser?.phone || prev.contactPhone
    }));
  }

  function handleTripChange(tripId: string) {
    const nextTrip = trips.find((trip) => trip.id === tripId);
    setForm((prev) => ({
      ...prev,
      tripId,
      travelDate: nextTrip?.departureTime || prev.travelDate
    }));
  }

  return (
    <div className="space-y-4 rounded-[28px] bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <FormField label="Khách hàng">
          <Select value={form.userId} onChange={(event) => handleUserChange(event.target.value)}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName} - {user.phone}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Chuyến xe">
          <Select value={form.tripId} onChange={(event) => handleTripChange(event.target.value)}>
            {trips.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {trip.code} - {trip.routeLabel}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Loại booking">
          <Select value={form.bookingType} onChange={(event) => setForm((prev) => ({ ...prev, bookingType: event.target.value }))}>
            <option value="SHARED">Xe ghép</option>
            <option value="PRIVATE">Bao xe</option>
          </Select>
        </FormField>
        <FormField label="Ngày đi">
          <Input type="datetime-local" value={form.travelDate} onChange={(event) => setForm((prev) => ({ ...prev, travelDate: event.target.value }))} />
        </FormField>
        <FormField label="Số hành khách">
          <Input
            type="number"
            min={1}
            max={12}
            value={form.passengerCount}
            onChange={(event) => setForm((prev) => ({ ...prev, passengerCount: Number(event.target.value) }))}
          />
        </FormField>
        <FormField label="Phương thức thanh toán">
          <Select value={form.paymentMethod} onChange={(event) => setForm((prev) => ({ ...prev, paymentMethod: event.target.value }))}>
            <option value="BANK_TRANSFER">Chuyển khoản</option>
            <option value="CASH">Tiền mặt</option>
            <option value="MOMO">Momo</option>
            <option value="VNPAY">VNPay</option>
          </Select>
        </FormField>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Tên liên hệ">
          <Input value={form.contactName} onChange={(event) => setForm((prev) => ({ ...prev, contactName: event.target.value }))} />
        </FormField>
        <FormField label="Số điện thoại">
          <Input value={form.contactPhone} onChange={(event) => setForm((prev) => ({ ...prev, contactPhone: event.target.value }))} />
        </FormField>
        <FormField label="Điểm đón">
          <Input value={form.pickupAddress} onChange={(event) => setForm((prev) => ({ ...prev, pickupAddress: event.target.value }))} />
        </FormField>
        <FormField label="Điểm trả">
          <Input value={form.dropoffAddress} onChange={(event) => setForm((prev) => ({ ...prev, dropoffAddress: event.target.value }))} />
        </FormField>
      </div>

      <FormField label="Ghi chú nội bộ / khách hàng">
        <Textarea
          placeholder="Ví dụ: khách đã gọi điện xác nhận, cần hỗ trợ đón tại cổng bệnh viện..."
          value={form.note}
          onChange={(event) => setForm((prev) => ({ ...prev, note: event.target.value }))}
        />
      </FormField>

      <Button
        disabled={isPending || !users.length || !trips.length}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson("/api/admin/bookings", "POST", form);
              toast.success("Đã tạo booking cho khách hàng");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể tạo booking");
            }
          })
        }
      >
        {isPending ? "Đang tạo booking..." : "Admin tạo booking"}
      </Button>
    </div>
  );
}

export function BookingWorkflowForm({
  bookingId,
  status,
  paymentStatus,
  paymentConfirmed,
  customerVerified,
  assignedDriverId,
  adminNote,
  drivers
}: {
  bookingId: string;
  status: string;
  paymentStatus: string;
  paymentConfirmed: boolean;
  customerVerified: boolean;
  assignedDriverId: string | null;
  adminNote: string | null;
  drivers: { id: string; fullName: string }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    status,
    paymentStatus,
    paymentConfirmed,
    customerVerified,
    assignedDriverId: assignedDriverId || "",
    adminNote: adminNote || ""
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <Select value={form.status} onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}>
          {["PENDING", "CONFIRMED", "PICKING_UP", "COMPLETED", "CANCELLED"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
        <Select value={form.paymentStatus} onChange={(event) => setForm((prev) => ({ ...prev, paymentStatus: event.target.value }))}>
          {["UNPAID", "PENDING", "PAID", "REFUNDED"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.customerVerified}
            onChange={(event) => setForm((prev) => ({ ...prev, customerVerified: event.target.checked }))}
          />
          Thông tin khách hợp lệ
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.paymentConfirmed}
            onChange={(event) => setForm((prev) => ({ ...prev, paymentConfirmed: event.target.checked }))}
          />
          Đã xác nhận chuyển khoản
        </label>
      </div>
      <Select value={form.assignedDriverId} onChange={(event) => setForm((prev) => ({ ...prev, assignedDriverId: event.target.value }))}>
        <option value="">Chưa gán tài xế</option>
        {drivers.map((driver) => (
          <option key={driver.id} value={driver.id}>
            {driver.fullName}
          </option>
        ))}
      </Select>
      <Textarea
        placeholder="Ghi chú nội bộ cho tài xế hoặc khách hàng"
        value={form.adminNote}
        onChange={(event) => setForm((prev) => ({ ...prev, adminNote: event.target.value }))}
      />
      <Button
        size="sm"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson(`/api/admin/bookings/${bookingId}`, "PATCH", form);
              toast.success("Đã cập nhật workflow đơn");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể cập nhật");
            }
          })
        }
      >
        {isPending ? "Đang lưu..." : "Lưu xử lý"}
      </Button>
    </div>
  );
}

export function UserRoleForm({ userId, role }: { userId: string; role: string }) {
  const router = useRouter();
  const [value, setValue] = useState(role);
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <Select className="h-10 rounded-xl" value={value} onChange={(event) => setValue(event.target.value)}>
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
        <option value="DRIVER">DRIVER</option>
      </Select>
      <Button
        size="sm"
        variant="secondary"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson(`/api/admin/users/${userId}`, "PATCH", { role: value });
              toast.success("Đã cập nhật role");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể cập nhật");
            }
          })
        }
      >
        Cập nhật
      </Button>
    </div>
  );
}

export function DriverCreateForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "Driver@123",
    experience: "3",
    status: "Đang hoạt động",
    rating: "4.8",
    avatar: ""
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Tên tài xế" value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} />
        <Input placeholder="Số điện thoại" value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
        <Input placeholder="Email đăng nhập" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
        <Input placeholder="Mật khẩu khởi tạo" value={form.password} onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))} />
        <Input placeholder="Kinh nghiệm (năm)" type="number" value={form.experience} onChange={(event) => setForm((prev) => ({ ...prev, experience: event.target.value }))} />
        <Input placeholder="Đánh giá" type="number" step="0.1" value={form.rating} onChange={(event) => setForm((prev) => ({ ...prev, rating: event.target.value }))} />
      </div>
      <Input placeholder="Avatar URL" value={form.avatar} onChange={(event) => setForm((prev) => ({ ...prev, avatar: event.target.value }))} />
      <Button
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson("/api/admin/drivers", "POST", {
                ...form,
                experience: Number(form.experience),
                rating: Number(form.rating)
              });
              toast.success("Đã thêm tài xế");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể thêm");
            }
          })
        }
      >
        Thêm tài xế
      </Button>
    </div>
  );
}

export function VehicleCreateForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    brand: "",
    model: "",
    type: "MPV cao cấp",
    seatCount: "7",
    licensePlate: "",
    color: "",
    amenities: ""
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Hãng xe" value={form.brand} onChange={(event) => setForm((prev) => ({ ...prev, brand: event.target.value }))} />
        <Input placeholder="Model" value={form.model} onChange={(event) => setForm((prev) => ({ ...prev, model: event.target.value }))} />
        <Input placeholder="Loại xe" value={form.type} onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))} />
        <Input placeholder="Số ghế" type="number" value={form.seatCount} onChange={(event) => setForm((prev) => ({ ...prev, seatCount: event.target.value }))} />
        <Input placeholder="Biển số" value={form.licensePlate} onChange={(event) => setForm((prev) => ({ ...prev, licensePlate: event.target.value }))} />
        <Input placeholder="Màu xe" value={form.color} onChange={(event) => setForm((prev) => ({ ...prev, color: event.target.value }))} />
      </div>
      <Textarea placeholder="Tiện ích" value={form.amenities} onChange={(event) => setForm((prev) => ({ ...prev, amenities: event.target.value }))} />
      <Button
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson("/api/admin/vehicles", "POST", { ...form, seatCount: Number(form.seatCount) });
              toast.success("Đã thêm xe");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể thêm");
            }
          })
        }
      >
        Thêm xe
      </Button>
    </div>
  );
}

export function RouteCreateForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    code: "",
    origin: "",
    destination: "",
    distanceKm: "100",
    sharedBaseFare: "200000",
    privateBaseFare: "1500000",
    durationText: "2h 30m"
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Mã tuyến" value={form.code} onChange={(event) => setForm((prev) => ({ ...prev, code: event.target.value }))} />
        <Input placeholder="Thời lượng" value={form.durationText} onChange={(event) => setForm((prev) => ({ ...prev, durationText: event.target.value }))} />
        <Input placeholder="Điểm đi" value={form.origin} onChange={(event) => setForm((prev) => ({ ...prev, origin: event.target.value }))} />
        <Input placeholder="Điểm đến" value={form.destination} onChange={(event) => setForm((prev) => ({ ...prev, destination: event.target.value }))} />
        <Input placeholder="Khoảng cách km" type="number" value={form.distanceKm} onChange={(event) => setForm((prev) => ({ ...prev, distanceKm: event.target.value }))} />
        <Input placeholder="Giá xe ghép" type="number" value={form.sharedBaseFare} onChange={(event) => setForm((prev) => ({ ...prev, sharedBaseFare: event.target.value }))} />
        <Input placeholder="Giá bao xe" type="number" value={form.privateBaseFare} onChange={(event) => setForm((prev) => ({ ...prev, privateBaseFare: event.target.value }))} />
      </div>
      <Button
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson("/api/admin/routes", "POST", {
                ...form,
                distanceKm: Number(form.distanceKm),
                sharedBaseFare: Number(form.sharedBaseFare),
                privateBaseFare: Number(form.privateBaseFare)
              });
              toast.success("Đã thêm tuyến");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể thêm");
            }
          })
        }
      >
        Thêm tuyến
      </Button>
    </div>
  );
}

export function TripCreateForm({
  routes,
  drivers,
  vehicles
}: {
  routes: { id: string; origin: string; destination: string }[];
  drivers: { id: string; fullName: string }[];
  vehicles: { id: string; brand: string; model: string }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    code: "",
    routeId: routes[0]?.id || "",
    driverId: drivers[0]?.id || "",
    vehicleId: vehicles[0]?.id || "",
    departureTime: "",
    pickupPoint: "",
    dropoffPoint: "",
    seatPrice: "250000",
    privatePrice: "1800000",
    seatsAvailable: "6",
    status: "Hoạt động"
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Mã chuyến" value={form.code} onChange={(event) => setForm((prev) => ({ ...prev, code: event.target.value }))} />
        <Input type="datetime-local" value={form.departureTime} onChange={(event) => setForm((prev) => ({ ...prev, departureTime: event.target.value }))} />
        <Select value={form.routeId} onChange={(event) => setForm((prev) => ({ ...prev, routeId: event.target.value }))}>
          {routes.map((route) => (
            <option key={route.id} value={route.id}>
              {route.origin} → {route.destination}
            </option>
          ))}
        </Select>
        <Select value={form.driverId} onChange={(event) => setForm((prev) => ({ ...prev, driverId: event.target.value }))}>
          {drivers.map((driver) => (
            <option key={driver.id} value={driver.id}>
              {driver.fullName}
            </option>
          ))}
        </Select>
        <Select value={form.vehicleId} onChange={(event) => setForm((prev) => ({ ...prev, vehicleId: event.target.value }))}>
          {vehicles.map((vehicle) => (
            <option key={vehicle.id} value={vehicle.id}>
              {vehicle.brand} {vehicle.model}
            </option>
          ))}
        </Select>
        <Input placeholder="Số chỗ còn lại" type="number" value={form.seatsAvailable} onChange={(event) => setForm((prev) => ({ ...prev, seatsAvailable: event.target.value }))} />
        <Input placeholder="Giá xe ghép" type="number" value={form.seatPrice} onChange={(event) => setForm((prev) => ({ ...prev, seatPrice: event.target.value }))} />
        <Input placeholder="Giá bao xe" type="number" value={form.privatePrice} onChange={(event) => setForm((prev) => ({ ...prev, privatePrice: event.target.value }))} />
      </div>
      <Input placeholder="Điểm đón" value={form.pickupPoint} onChange={(event) => setForm((prev) => ({ ...prev, pickupPoint: event.target.value }))} />
      <Input placeholder="Điểm trả" value={form.dropoffPoint} onChange={(event) => setForm((prev) => ({ ...prev, dropoffPoint: event.target.value }))} />
      <Button
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson("/api/admin/trips", "POST", {
                ...form,
                seatPrice: Number(form.seatPrice),
                privatePrice: Number(form.privatePrice),
                seatsAvailable: Number(form.seatsAvailable)
              });
              toast.success("Đã thêm chuyến");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể thêm");
            }
          })
        }
      >
        Thêm chuyến
      </Button>
    </div>
  );
}

export function ContentUpdateForm({
  block
}: {
  block: { id: string; title: string; subtitle: string; description: string; ctaLabel: string | null; ctaHref: string | null };
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: block.title,
    subtitle: block.subtitle,
    description: block.description,
    ctaLabel: block.ctaLabel || "",
    ctaHref: block.ctaHref || ""
  });
  const [isPending, startTransition] = useTransition();

  return (
    <div className="rounded-[28px] bg-slate-50 p-5">
      <div className="grid gap-4">
        <FormField label="Tiêu đề">
          <Input value={form.title} onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))} />
        </FormField>
        <FormField label="Subtitle">
          <Input value={form.subtitle} onChange={(event) => setForm((prev) => ({ ...prev, subtitle: event.target.value }))} />
        </FormField>
        <FormField label="Mô tả">
          <Textarea value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} />
        </FormField>
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder="CTA label" value={form.ctaLabel} onChange={(event) => setForm((prev) => ({ ...prev, ctaLabel: event.target.value }))} />
          <Input placeholder="CTA href" value={form.ctaHref} onChange={(event) => setForm((prev) => ({ ...prev, ctaHref: event.target.value }))} />
        </div>
      </div>
      <Button
        className="mt-4"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            try {
              await submitJson(`/api/admin/content/${block.id}`, "PATCH", form);
              toast.success("Đã cập nhật nội dung");
              router.refresh();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Không thể cập nhật");
            }
          })
        }
      >
        Lưu nội dung
      </Button>
    </div>
  );
}

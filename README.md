# LuxRide Booking Platform

Website đặt xe ghép và bao xe full-stack, giao diện premium, responsive tốt trên mobile/desktop, chạy trực tiếp trong Visual Studio Code và đã được chuẩn bị để deploy lên Vercel.

## Kiến trúc đề xuất

- Frontend: `Next.js 15` + `React 19` + `TypeScript`
- UI: `Tailwind CSS` + component tái sử dụng tự thiết kế
- Backend: `Next.js App Router` + `Route Handlers`
- Database: `Prisma ORM` + `PostgreSQL`
- Authentication: `JWT session cookie`
- Validation: `Zod`
- Notifications: `Sonner`

Lý do chọn:

- Chạy gọn trong 1 project, phù hợp demo, đồ án và mở trong VS Code.
- Không phải tách frontend/backend riêng khi chưa cần.
- Phù hợp hơn với môi trường serverless như Vercel.
- Cấu trúc đủ rõ để scale thêm payment gateway, audit log, email, queue, realtime.

## Tính năng đã có

### User

- Trang chủ premium với hero lớn, form tìm xe, tuyến nổi bật, lợi ích, quy trình, testimonial
- Tìm chuyến theo điểm đi/đến, loại xe, giá, sắp xếp, phân trang
- Trang chi tiết chuyến xe
- Đặt xe ghép / bao xe
- Tính giá tự động
- Kiểm tra số ghế còn lại
- Đăng ký / đăng nhập / đăng xuất
- Mock flow quên mật khẩu
- Hồ sơ cá nhân
- Lịch sử chuyến đi
- Hủy đơn khi còn đủ điều kiện
- Thông báo booking

### Admin

- Dashboard tổng quan
- Quản lý booking và cập nhật trạng thái
- Quản lý người dùng và phân quyền
- Quản lý chuyến xe
- Quản lý tuyến đường
- Quản lý xe
- Quản lý tài xế
- Quản lý nội dung landing page

## Tài khoản seed sẵn

- Admin:
  - Email: `admin@luxride.vn`
  - Password: `Admin@123`
- User:
  - Email: `user@luxride.vn`
  - Password: `User@123`

## Cấu trúc thư mục

```text
.
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.ts
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ (auth)/
│  │  ├─ (public)/
│  │  ├─ admin/
│  │  └─ api/
│  ├─ components/
│  │  ├─ account/
│  │  ├─ admin/
│  │  ├─ booking/
│  │  ├─ home/
│  │  ├─ layout/
│  │  ├─ search/
│  │  └─ ui/
│  └─ lib/
│     ├─ services/
│     ├─ api.ts
│     ├─ auth.ts
│     ├─ constants.ts
│     ├─ prisma.ts
│     ├─ query.ts
│     ├─ utils.ts
│     └─ validators.ts
├─ .env.example
├─ package.json
└─ README.md
```

## Hướng dẫn chạy trong Visual Studio Code

### 1. Mở project

```bash
code .
```

### 2. Cài dependencies

```bash
npm install
```

### 3. Tạo biến môi trường

```bash
copy .env.example .env
```

Nếu dùng macOS/Linux:

```bash
cp .env.example .env
```

### 4. Chuẩn bị PostgreSQL

Tạo một PostgreSQL database trước khi chạy local hoặc deploy. Có thể dùng:

- Prisma Postgres
- Neon
- Supabase
- Railway Postgres

Sau đó cập nhật `.env` với connection string thật.

Ví dụ:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/luxride?schema=public"
```

### 5. Tạo database schema

Nếu đang phát triển local:

```bash
npm run db:migrate -- --name init
```

Hoặc nếu database đã có sẵn và chỉ muốn apply schema nhanh:

```bash
npm run db:push
```

### 6. Seed dữ liệu mẫu

```bash
npm run db:seed
```

### 7. Chạy local

```bash
npm run dev
```

Mở:

- User site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

## Environment variables

Xem file `.env.example`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/luxride?schema=public"
JWT_SECRET="replace-with-a-long-random-secret-at-least-32-chars"
NEXT_PUBLIC_APP_NAME="LuxRide"
NEXT_PUBLIC_BASE_URL="https://your-project-name.vercel.app"
```

## Scripts npm

- `npm run dev`: chạy local development
- `npm run build`: build production
- `npm run vercel-build`: build dùng cho Vercel, tự chạy migrate deploy trước build
- `npm run start`: chạy production build
- `npm run db:push`: đồng bộ schema Prisma vào database
- `npm run db:migrate`: tạo migration mới khi đang phát triển
- `npm run db:deploy`: apply migration ở production
- `npm run db:seed`: seed dữ liệu demo
- `npm run db:studio`: mở Prisma Studio

## Deploy lên Vercel

### Cách nhanh nhất

1. Đẩy source code lên GitHub.
2. Tạo PostgreSQL database cloud.
3. Vào [Vercel](https://vercel.com), chọn `Add New Project`.
4. Import repository GitHub.
5. Trong phần Environment Variables, thêm:

- `DATABASE_URL`
- `JWT_SECRET`
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_BASE_URL`

6. Deploy.

Project đã có sẵn:

- `vercel.json`
- script `npm run vercel-build`
- Prisma migration đầu tiên trong `prisma/migrations`

### Giá trị env gợi ý trên Vercel

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/luxride?schema=public
JWT_SECRET=mot-secret-rat-dai-va-kho-doan
NEXT_PUBLIC_APP_NAME=LuxRide
NEXT_PUBLIC_BASE_URL=https://your-project-name.vercel.app
```

### Sau khi deploy xong

Nếu database production chưa có dữ liệu mẫu, chạy seed từ máy local:

```bash
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/luxride?schema=public"
npm run db:seed
```

Hoặc tạo script CI/CD riêng nếu muốn seed tự động cho môi trường staging/demo.

## Gợi ý database cloud

- `Prisma Postgres`: tích hợp tốt với Prisma và Vercel
- `Neon`: phổ biến, free tier tốt
- `Supabase`: dễ quản lý và có dashboard đẹp

## Mở rộng tiếp theo

- Tích hợp thanh toán thật: `VNPay`, `Momo`, `ZaloPay`
- Gửi email / SMS xác nhận
- Upload ảnh bằng S3/Cloudinary
- Dashboard analytics bằng chart thực tế
- Audit log cho admin
- Tách module payment / notification / pricing thành service riêng

## Ghi chú

- Bản hiện tại đã được chuẩn bị để deploy public lên Vercel.
- Toàn bộ UI, auth, API, seed, migration và admin đã được viết bằng code thật.
- Các trang dùng Prisma đã được chuyển sang render động để tránh lỗi truy cập DB ngay trong bước build ban đầu.

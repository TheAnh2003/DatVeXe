-- AlterEnum
ALTER TYPE "UserRole" ADD VALUE IF NOT EXISTS 'DRIVER';

-- AlterTable
ALTER TABLE "Driver" ADD COLUMN "userId" TEXT;

-- AlterTable
ALTER TABLE "Booking"
ADD COLUMN "paymentConfirmed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "customerVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "assignedDriverId" TEXT,
ADD COLUMN "assignedAt" TIMESTAMP(3),
ADD COLUMN "adminNote" TEXT;

-- Backfill driver accounts for existing rows if any are present
INSERT INTO "User" ("id", "fullName", "email", "phone", "passwordHash", "role", "avatar", "createdAt", "updatedAt")
SELECT
  CONCAT('drv_', "Driver"."id"),
  "Driver"."fullName",
  LOWER(REPLACE(REPLACE("Driver"."fullName", ' ', '.'), 'đ', 'd')) || '@luxride.vn',
  "Driver"."phone",
  '$2a$10$3euPcmQFCiblsZeEu5s7p.v4e0Sn5x0UP5pqf8xH7p2NN7Rk9R4n6',
  'USER'::"UserRole",
  "Driver"."avatar",
  NOW(),
  NOW()
FROM "Driver"
WHERE "Driver"."userId" IS NULL
ON CONFLICT ("email") DO NOTHING;

UPDATE "Driver"
SET "userId" = CONCAT('drv_', "Driver"."id")
WHERE "userId" IS NULL;

ALTER TABLE "Driver" ALTER COLUMN "userId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Driver_userId_key" ON "Driver"("userId");

-- AddForeignKey
ALTER TABLE "Driver" ADD CONSTRAINT "Driver_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_assignedDriverId_fkey" FOREIGN KEY ("assignedDriverId") REFERENCES "Driver"("id") ON DELETE SET NULL ON UPDATE CASCADE;

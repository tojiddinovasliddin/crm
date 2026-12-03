/*
  Warnings:

  - You are about to drop the column `password` on the `centers` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `centers` table. All the data in the column will be lost.
  - You are about to drop the column `photo` on the `centers` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'CREATOR';

-- DropIndex
DROP INDEX "centers_phone_key";

-- AlterTable
ALTER TABLE "centers" DROP COLUMN "password",
DROP COLUMN "phone",
DROP COLUMN "photo";

-- CreateTable
CREATE TABLE "creator" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "center_id" INTEGER NOT NULL,

    CONSTRAINT "creator_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "creator_name_key" ON "creator"("name");

-- CreateIndex
CREATE UNIQUE INDEX "creator_center_id_name_key" ON "creator"("center_id", "name");

-- AddForeignKey
ALTER TABLE "creator" ADD CONSTRAINT "creator_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

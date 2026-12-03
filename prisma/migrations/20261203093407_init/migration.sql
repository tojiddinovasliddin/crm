/*
  Warnings:

  - A unique constraint covering the columns `[phone]` on the table `creator` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[center_id]` on the table `creator` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password` to the `creator` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `creator` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "creator_center_id_name_key";

-- AlterTable
ALTER TABLE "creator" ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "photo" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "creator_phone_key" ON "creator"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "creator_center_id_key" ON "creator"("center_id");

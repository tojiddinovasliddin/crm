/*
  Warnings:

  - You are about to drop the column `photo` on the `superadmin` table. All the data in the column will be lost.
  - Added the required column `phone` to the `superadmin` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "superadmin" DROP COLUMN "photo",
ADD COLUMN     "phone" TEXT NOT NULL;

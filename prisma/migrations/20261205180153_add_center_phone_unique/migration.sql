/*
  Warnings:

  - You are about to drop the column `fullanme` on the `creator` table. All the data in the column will be lost.
  - Added the required column `fullname` to the `creator` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "creator" DROP COLUMN "fullanme",
ADD COLUMN     "fullname" TEXT NOT NULL;

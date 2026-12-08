/*
  Warnings:

  - Added the required column `password` to the `staff` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "staff" ADD COLUMN     "password" TEXT NOT NULL;

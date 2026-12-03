/*
  Warnings:

  - Added the required column `role` to the `superadmin` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "superadmin" ADD COLUMN     "role" "Role" NOT NULL;

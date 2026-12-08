/*
  Warnings:

  - A unique constraint covering the columns `[login]` on the table `creator` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "creator" ADD COLUMN     "login" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "creator_login_key" ON "creator"("login");

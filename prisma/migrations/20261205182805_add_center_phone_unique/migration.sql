/*
  Warnings:

  - A unique constraint covering the columns `[login]` on the table `staff` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[login]` on the table `student` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[login]` on the table `superadmin` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[login]` on the table `teachers` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "staff_login_key" ON "staff"("login");

-- CreateIndex
CREATE UNIQUE INDEX "student_login_key" ON "student"("login");

-- CreateIndex
CREATE UNIQUE INDEX "superadmin_login_key" ON "superadmin"("login");

-- CreateIndex
CREATE UNIQUE INDEX "teachers_login_key" ON "teachers"("login");

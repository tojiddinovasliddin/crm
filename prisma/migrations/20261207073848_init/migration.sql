/*
  Warnings:

  - A unique constraint covering the columns `[center_id,name]` on the table `branches` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "branches_center_id_key";

-- DropIndex
DROP INDEX "branches_name_key";

-- CreateIndex
CREATE UNIQUE INDEX "branches_center_id_name_key" ON "branches"("center_id", "name");

/*
  Warnings:

  - You are about to drop the column `name` on the `creator` table. All the data in the column will be lost.
  - Added the required column `fullanme` to the `creator` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "creator_name_key";

-- AlterTable
ALTER TABLE "creator" DROP COLUMN "name",
ADD COLUMN     "fullanme" TEXT NOT NULL;

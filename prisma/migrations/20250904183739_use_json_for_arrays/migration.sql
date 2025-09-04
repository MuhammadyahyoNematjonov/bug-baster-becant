/*
  Warnings:

  - You are about to drop the column `status` on the `Workshop` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `Workshop` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Workshop" DROP COLUMN "status",
DROP COLUMN "year";

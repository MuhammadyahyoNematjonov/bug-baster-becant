/*
  Warnings:

  - You are about to drop the column `sertificates` on the `Workshop` table. All the data in the column will be lost.
  - You are about to drop the column `technologies` on the `Workshop` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Workshop" DROP COLUMN "sertificates",
DROP COLUMN "technologies";

-- CreateTable
CREATE TABLE "public"."Workshop" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "technologies" JSONB NOT NULL,
    "status" TEXT NOT NULL,
    "sertificates" JSONB NOT NULL,

    CONSTRAINT "Workshop_pkey" PRIMARY KEY ("id")
);

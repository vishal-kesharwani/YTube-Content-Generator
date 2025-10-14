-- AlterTable
ALTER TABLE "User" ADD COLUMN     "hashedRefreshToken" TEXT,
ADD COLUMN     "refreshTokenExpiry" TIMESTAMP(3);

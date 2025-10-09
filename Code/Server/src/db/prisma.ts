import { PrismaClient } from "@prisma/client";
import logger from "../config/logger";

export const prisma = new PrismaClient();

prisma
  .$connect()
  .then(() => logger.info("Connected to PostgreSQL"))
  .catch((err: string) => {
    logger.error("Database connection error: " + err);
    process.exit(1);
  });

import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import { scriptInputSchema } from "../utils/validateInput";
import { logger } from "../config/logger";

const prisma = new PrismaClient();

export const createScript = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = scriptInputSchema.parse(req.body);

    const script = await prisma.script.create({
      data: {
        idea: parsed.idea,
        type: parsed.type,
        tone: parsed.tone,
        duration: parsed.duration,
        userId: 1, // temporary until auth is added
      },
    });

    logger.info(`✅ Script created: ${script.idea}`);
    res.status(201).json(script);
  } catch (err) {
    next(err);
  }
};

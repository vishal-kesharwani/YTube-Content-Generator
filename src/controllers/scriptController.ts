import { Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import { scriptInputSchema } from "../utils/validateInput";
import { logger } from "../config/logger";
import { generateScriptContent } from "../services/scriptService";
import { AuthRequest } from "../middlewares/auth.middleware"; // import your AuthRequest type

const prisma = new PrismaClient();

export const createScript = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const parsed = scriptInputSchema.parse(req.body);

    // Generate script content using GPT
    const output = await generateScriptContent(parsed);

    // Save to database using actual authenticated userId
    const script = await prisma.script.create({
      data: {
        idea: parsed.idea,
        type: parsed.type,
        tone: parsed.tone,
        duration: parsed.duration,
        output,
        userId: req.userId!, // <-- use userId from auth middleware
      },
    });

    logger.info(`✅ Script created: ${script.idea}`);
    res.status(201).json(script);
  } catch (err) {
    next(err);
  }
};

export const getUserScripts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!; // <-- use authenticated userId

    const scripts = await prisma.script.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json({ success: true, scripts });
  } catch (err) {
    next(err);
  }
};

export const updateScript = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { scriptId } = req.params;
    const parsed = scriptInputSchema.partial().parse(req.body);
    const userId = req.userId!;

    const script = await prisma.script.updateMany({
      where: {
        id: Number(scriptId),
        userId,
      },
      data: {
        ...parsed,
        output: undefined, // optional: clear old GPT output if input changes
      },
    });

    if (script.count === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Script not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Script updated successfully" });
  } catch (err) {
    next(err);
  }
};

export const deleteScript = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { scriptId } = req.params;
    const userId = req.userId!;

    const deleted = await prisma.script.deleteMany({
      where: {
        id: Number(scriptId),
        userId,
      },
    });

    if (deleted.count === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Script not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Script deleted successfully" });
  } catch (err) {
    next(err);
  }
};

import {Request,Response} from "express";
import { saveOrUpdateUser } from "../user/user.service";
import { fetchTrendingTopics } from "./homepage.service";
import logger from "../../config/logger";
import { z } from "zod";

const homepageSchema = z.object({
  userId: z.string(),
  name: z.string().optional(),
  email: z.string().optional(),
  niche: z.string().optional(),
  country: z.string().optional(),
});

export async function handleHomepage(req: Request, res: Response) {
  try {
    const parsed = homepageSchema.parse(req.body);

    await saveOrUpdateUser(parsed);
    const trends = await fetchTrendingTopics(parsed.niche, parsed.country);

    res.json({
      message: "User stored successfully",
      trendingTopics: trends,
    });
  } catch (err: any) {
    logger.error("Homepage error: " + err.message);
    res.status(400).json({ error: err.message });
  }
}

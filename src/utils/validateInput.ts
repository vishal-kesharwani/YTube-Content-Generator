import { z } from "zod";

export const scriptInputSchema = z.object({
  idea: z.string().min(3),
  type: z.enum(["Short", "Long"]),
  tone: z.string().optional(),
  duration: z.number().optional(),
});

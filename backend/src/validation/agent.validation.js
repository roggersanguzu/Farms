import { z } from "zod";
export const agentSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(1200),
      }),
    )
    .min(1)
    .max(12),
});
export const translateSchema=z.object({language:z.enum(["fr","ar"]),texts:z.array(z.string().trim().min(1).max(500)).min(1).max(60)});

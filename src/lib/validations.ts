import { z } from "zod";

export const brandAnalysisSchema = z.object({
  site_url: z.string().url("A valid physical URL is required"),
  colors: z.array(z.string()).optional(),
  fonts: z.array(z.string()).optional(),
  description: z.string().optional(),
});

export const imageGenerationSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
  brandData: z.any().optional(),
  dimensions: z.string().optional().default("1024x1024"),
  resolution: z.string().optional().default("Standard"),
  assets: z.array(z.string()).optional(),
  isRegeneration: z.boolean().optional().default(false),
  teamId: z.string().nullable().optional(),
});

export const videoRenderSchema = z.object({
  code: z.string().min(1, "Remotion code is required"),
  assets: z.object({
    logoUrl: z.string().optional(),
    userImages: z.array(z.string()).optional(),
  }).optional(),
  duration: z.number().optional().default(300),
  width: z.number().optional().default(1280),
  height: z.number().optional().default(720),
  teamId: z.string().optional(),
  brandId: z.string().optional(),
});

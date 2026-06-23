import { z } from "zod";

/**
 * PROFILE INPUT (Onboarding)
 */
export const UserProfileSchema = z.object({
  display_name: z.string().min(2),
  role: z.string().optional(),
  bio: z.string().optional(),
  location: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  linkedin: z.string().optional(),
  github: z.string().optional(),
});

/**
 * PROJECT INPUT
 */
export const ProjectSchema = z.object({
  portfolio_id: z.string(),
  title: z.string().min(2),
  description: z.string().optional(),
  tech_stack: z.array(z.string()).optional(),
  github_url: z.string().optional(),
  live_url: z.string().optional(),
});

/**
 * CV UPLOAD METADATA
 */
export const CVUploadSchema = z.object({
  user_id: z.string(),
  file_name: z.string(),
  file_type: z.string(),
  size_bytes: z.number(),
});
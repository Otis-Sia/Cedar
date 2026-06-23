import { z } from "zod";

export const CVDataSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),

  summary: z.string().optional(),

  skills: z.array(z.string()).default([]),

  education: z.array(
    z.object({
      school: z.string(),
      degree: z.string().optional(),
      year: z.string().optional(),
    })
  ).default([]),

  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      description: z.string().optional(),
    })
  ).default([]),
});

export type CVData = z.infer<typeof CVDataSchema>;
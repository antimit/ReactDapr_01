// src/validation/project.schema.ts
import { z } from "zod";

export const ProjectSchema = z.object({
  id: z
    .string()
    .trim()
    .min(1, "Project ID is required")
    .regex(/^[A-Za-z0-9-_]{3,32}$/, "ID must be 3–32 chars (letters, numbers, - or _)"),
  name: z
    .string()
    .trim()
    .min(5, "Project name is required")
    .max(120, "Project name is too long"),
  notes: z
    .string()
    .trim()
    .max(5000, "Notes are too long")
    .optional()
    .or(z.literal("")),
  deleted: z.boolean(),
});

export type ProjectInput = z.infer<typeof ProjectSchema>;

import { z } from "zod";

// Reusable helpers
const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters")
  .refine(v => /[a-z]/.test(v), "Must include a lowercase letter")
  .refine(v => /[A-Z]/.test(v), "Must include an uppercase letter")
  .refine(v => /[0-9]/.test(v), "Must include a number")
  .refine(v => /[^A-Za-z0-9]/.test(v), "Must include a symbol");

export const SignupSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Name is required")
    .max(120, "Name is too long"),
  email: z.string()
    .trim()
    .toLowerCase()
    .email("Invalid email format"),
  password: passwordSchema,
  confirmPassword: z.string(),
  agreeToTerms: z
  .boolean()
  .refine(v => v === true, { message: "You must agree to the terms and conditions" }),

}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });
  }
});

// Use this for your TypeScript types:
export type SignupInput = z.infer<typeof SignupSchema>;

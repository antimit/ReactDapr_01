import { z } from "zod";
export const TempUserSchema = z.object({ email: z.string().email().optional(), uid: z.string() });
export type TempUser = z.infer<typeof TempUserSchema>;

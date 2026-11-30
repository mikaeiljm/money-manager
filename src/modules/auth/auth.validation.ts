import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(8),
});

// Build the TypeScript type from the schema
export type RegisterInput = z.infer<typeof registerSchema>;
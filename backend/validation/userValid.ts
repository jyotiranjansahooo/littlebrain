import { z } from "zod";

export const registerUserSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(12, "Username must be at most 12 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),

  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .transform((val) => val.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(10, "Password must be at most 10 characters")
    .regex(/[A-Z]/, "Must contain one uppercase letter")
    .regex(/[a-z]/, "Must contain one lowercase letter")
    .regex(/[0-9]/, "Must contain one number")
    .regex(/[^A-Za-z0-9]/, "Must contain one special character"),

  level: z
    .number()
    .int("Level must be a whole number")
    .min(1, "Level must be at least 1")
    .max(100, "Level must be at most 100")
    .optional()
    .default(1),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;

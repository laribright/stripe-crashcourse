import { z } from "zod"

export const signInSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Min 6 characters"),
})

export const signUpSchema = z
  .object({
    email: z
      .string()
      .nonempty("Email is required")
      .email("Invalid email"),
    name: z.string().nonempty("Name is required"),
    password: z
      .string()
      .nonempty("Password is required")
      .min(6, "Min 6 characters"),
    confirmPassword: z
      .string()
      .nonempty("Please confirm your password"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

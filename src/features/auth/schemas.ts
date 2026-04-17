import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const signupSchema = z.object({
  fullName: z.string().min(3, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z.string().min(10, "Enter a valid phone number."),
  accountType: z.enum(["school", "office", "home"]),
  organizationName: z.string().min(2, "Enter the organization or household name."),
  location: z.string().min(3, "Enter a pickup location."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Z]/, "Include at least one uppercase letter.")
    .regex(/[0-9]/, "Include at least one number."),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address."),
});

export const profileSchema = z.object({
  fullName: z.string().min(3, "Enter your full name."),
  phone: z.string().min(10, "Enter a valid phone number."),
  location: z.string().min(3, "Enter your location."),
  organizationName: z.string().min(2, "Enter your organization name."),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type SignupSchema = z.infer<typeof signupSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type ProfileSchema = z.infer<typeof profileSchema>;

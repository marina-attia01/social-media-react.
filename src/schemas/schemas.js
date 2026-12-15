import { z } from "zod";

// ---------- Sign up ----------
export const registerSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.email("Please enter a valid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Za-z]/, "Password must contain a letter")
      .regex(/[0-9]/, "Password must contain a number"),
    rePassword: z.string().min(1, "Please confirm your password"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(["male", "female"], "Please choose your gender"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

// ---------- Login ----------
export const loginSchema = z.object({
  email: z.email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

// ---------- Change password ----------
export const changePasswordSchema = z
  .object({
    password: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .regex(/[A-Za-z]/, "New password must contain a letter")
      .regex(/[0-9]/, "New password must contain a number"),
    confirmNewPassword: z.string().min(1, "Please confirm the new password"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.password !== data.newPassword, {
    message: "New password must be different from the current one",
    path: ["newPassword"],
  });

// ---------- Post ----------
export const postSchema = z.object({
  body: z.string().trim().min(1, "Write something first").max(3000, "Too long"),
  image: z.any().optional(),
});

// ---------- Comment ----------
export const commentSchema = z.object({
  content: z.string().trim().min(1, "Comment can't be empty").max(1000, "Too long"),
});

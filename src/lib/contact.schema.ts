import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell me your name").max(100, "Keep it under 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Keep it under 255 characters"),
  subject: z.string().trim().min(1, "Add a short subject").max(150, "Keep it under 150 characters"),
  message: z.string().trim().min(1, "Write a short message").max(2000, "Keep it under 2000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

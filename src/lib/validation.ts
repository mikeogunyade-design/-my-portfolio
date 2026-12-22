import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email.").max(254),
  subject: z.string().trim().min(3, "Please add a subject.").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000),
  category: z.enum(["", "Internship", "Collaboration", "Question"]).optional(),
  website: z.string().max(200).optional(),
});
export type ContactValues = z.infer<typeof contactSchema>;

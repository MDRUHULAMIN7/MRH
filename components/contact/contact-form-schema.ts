import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(24, "Enter a valid phone number.")
    .regex(/^[+\d][\d\s()-]+$/, "Use a valid phone number format."),
  subject: z.enum(["general", "meeting", "company-profile"], {
    message: "Select an inquiry subject.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Add a little more detail (at least 20 characters).")
    .max(2000, "Keep the message under 2,000 characters."),
  consent: z
    .boolean()
    .refine(Boolean, "Please confirm we may respond to this inquiry."),
  website: z.string().max(0, "Spam check failed."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

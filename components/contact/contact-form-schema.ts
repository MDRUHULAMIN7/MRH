import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  organization: z
    .string()
    .trim()
    .max(120, "Keep the organization name under 120 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(24, "Enter a valid phone number.")
    .regex(/^[+\d][\d\s()-]+$/, "Use a valid phone number format."),
  email: z.email("Enter a valid email address."),
  service: z.string().min(1, "Select the service you need."),
  location: z.string().trim().min(2, "Enter the project or delivery location."),
  summary: z
    .string()
    .trim()
    .min(20, "Add a little more detail (at least 20 characters).")
    .max(2000, "Keep the summary under 2,000 characters."),
  preferredContact: z.enum(["phone", "email"], {
    message: "Choose how you prefer to be contacted.",
  }),
  consent: z.boolean().refine((value) => value, {
    message: "Please confirm we may respond to this inquiry.",
  }),
  website: z.string().max(0, "Spam check failed."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

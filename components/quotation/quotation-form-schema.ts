import { z } from "zod";

export const quotationFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  organization: z
    .string()
    .trim()
    .max(120, "Keep the organization name under 120 characters."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(24, "Enter a valid phone number.")
    .regex(/^[+\d][\d\s()-]+$/, "Use a valid phone number format."),
  service: z.string().min(1, "Select the service you need."),
  location: z.string().trim().min(2, "Enter the project or delivery location."),
  requirements: z
    .string()
    .trim()
    .min(20, "Add a little more detail (at least 20 characters).")
    .max(3000, "Keep requirements under 3,000 characters."),
  budget: z
    .string()
    .trim()
    .max(80, "Keep the budget note under 80 characters."),
  timeline: z
    .string()
    .trim()
    .max(80, "Keep the timeline note under 80 characters."),
  consent: z
    .boolean()
    .refine(Boolean, "Please confirm we may respond to this request."),
  website: z.string().max(0, "Spam check failed."),
});

export type QuotationFormValues = z.infer<typeof quotationFormSchema>;

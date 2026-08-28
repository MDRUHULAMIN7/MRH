import type { ContactFormValues } from "@/components/contact/contact-form-schema";

export type ContactSubmissionResult = { readonly reference: string };

export async function submitContactDemo(
  payload: ContactFormValues,
): Promise<ContactSubmissionResult> {
  void payload;
  await new Promise((resolve) => window.setTimeout(resolve, 700));

  return { reference: `MRH-DEMO-${Date.now().toString().slice(-6)}` };
}

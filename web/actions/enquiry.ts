"use server";

import { headers } from "next/headers";
import { enquirySchema } from "@/lib/validations/forms";
import { contactToEmail, getResend } from "@/lib/email/resend";
import { enquiryCustomerEmail, enquiryInternalEmail } from "@/lib/email/messages";
import { sendBrandedEmail } from "@/lib/email/template";
import { rateLimit } from "@/lib/rate-limit";

export type EnquiryActionResult =
  | { success: true }
  | { success: false; error: string; fields?: Record<string, string[]> };

export async function submitEnquiryForm(data: unknown): Promise<EnquiryActionResult> {
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please check the form fields.",
      fields: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const limited = rateLimit(`enquiry:${ip}`);
  if (!limited.ok) {
    return { success: false, error: "Too many requests. Please try again shortly." };
  }

  const lead = parsed.data;

  if (!getResend()) {
    if (process.env.NODE_ENV === "production") {
      console.error("[enquiry form] RESEND_API_KEY is missing");
      return { success: false, error: "Could not send your enquiry. Please call or WhatsApp us." };
    }
    console.info("[enquiry form]", lead);
    return { success: true };
  }

  const internal = enquiryInternalEmail(lead);
  const customer = enquiryCustomerEmail(lead);

  try {
    await sendBrandedEmail({
      to: contactToEmail,
      replyTo: lead.email,
      subject: internal.subject,
      document: internal.document,
    });
  } catch (err) {
    console.error(err);
    return { success: false, error: "Could not send your enquiry. Please call or WhatsApp us." };
  }

  try {
    await sendBrandedEmail({
      to: lead.email,
      replyTo: contactToEmail,
      subject: customer.subject,
      document: customer.document,
    });
  } catch (err) {
    console.error("[enquiry form] customer confirmation was not delivered", err);
  }

  return { success: true };
}

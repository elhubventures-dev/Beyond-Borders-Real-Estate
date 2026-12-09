import { z } from "zod";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { inspectionScheduleIssue } from "@/lib/inspection-slot";

const serviceValues = [...site.services] as [string, ...string[]];

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  service: z.enum(serviceValues),
  message: z.string().min(5, "Please add a short comment").max(5000),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const inspectionProjects = projects.map((p) => p.inspectionLabel) as [
  string,
  ...string[],
];

export const inspectionSchema = z
  .object({
    name: z.string().min(2, "Please enter your full name"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(7, "Enter a valid phone number"),
    project: z.enum(inspectionProjects),
    date: z.string().min(1, "Choose a preferred date"),
    time: z.string().min(1, "Choose a preferred time"),
  })
  .superRefine((value, ctx) => {
    const issue = inspectionScheduleIssue(value.date, value.time);
    if (!issue) return;
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: [issue.path], message: issue.message });
  });

export type InspectionFormData = z.infer<typeof inspectionSchema>;

export const downloadLeadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter your phone number")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
  document: z.string().trim().min(2).max(80),
  href: z
    .string()
    .trim()
    .max(200)
    .refine((value) => value.startsWith("/media/") && !value.includes(".."), "Invalid document")
    .optional(),
});

export type DownloadLeadData = z.infer<typeof downloadLeadSchema>;

export const enquiryInterests = [
  "Land",
  "Residential Property",
  "Commercial Property",
  "Estate Investment",
  "Other",
] as const;

export const enquiryBudgets = [
  "Below ₦5 Million",
  "₦5M – ₦10M",
  "₦10M – ₦20M",
  "₦20M – ₦50M",
  "₦50M – ₦100M",
  "Above ₦100M",
] as const;

export const enquiryPurposes = [
  "Personal Use",
  "Investment / Capital Appreciation",
  "Building for Rental Income",
  "Land Banking",
] as const;

export const enquirySources = [
  "Facebook",
  "Instagram",
  "WhatsApp",
  "Referral",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone or WhatsApp number")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone or WhatsApp number"),
  email: z.string().trim().email("Enter a valid email"),
  interest: z.array(z.enum(enquiryInterests)).min(1, "Choose at least one property"),
  budget: z.enum(enquiryBudgets, { message: "Choose your budget" }),
  purpose: z.enum(enquiryPurposes, { message: "Choose your purpose for buying" }),
  source: z.enum(enquirySources, { message: "Tell us how you heard about us" }),
  declaration: z
    .boolean()
    .refine((value) => value === true, { message: "Please confirm the declaration to continue" }),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;

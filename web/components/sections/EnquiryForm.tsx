"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  enquiryBudgets,
  enquiryInterests,
  enquiryPurposes,
  enquirySchema,
  enquirySources,
  type EnquiryFormData,
} from "@/lib/validations/forms";
import { submitEnquiryForm } from "@/actions/enquiry";
import { site } from "@/content/site";

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const form = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      interest: [],
      declaration: false,
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setStatus("idle");
    setError(null);
    const result = await submitEnquiryForm(data);
    if (result.success) {
      setStatus("success");
      form.reset();
      return;
    }
    setStatus("error");
    setError(result.error);
    if (result.fields) {
      for (const [key, messages] of Object.entries(result.fields)) {
        const message = messages?.[0];
        if (message) form.setError(key as keyof EnquiryFormData, { message });
      }
    }
  });

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-bb-border bg-white px-6 py-12 text-center shadow-sm sm:px-10" role="status">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-bb-bronze-dark">Enquiry received</p>
        <h2 className="mt-3 font-display text-3xl font-medium text-bb-obsidian">Thank you for choosing Beyond Borders.</h2>
        <p className="mt-3 font-display text-xl text-bb-bronze-dark">Achieving More.</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600">
          A consultant will review your answers and follow up with property options that fit your budget and purpose.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-bb-border bg-white p-6 shadow-sm sm:p-10" noValidate>
      <div className="space-y-8">
        <TextQuestion
          step="01"
          label="Full name"
          error={form.formState.errors.name?.message}
        >
          <input className="input-field" {...form.register("name")} autoComplete="name" placeholder="Your full name" />
        </TextQuestion>

        <TextQuestion
          step="02"
          label="Phone number / WhatsApp"
          error={form.formState.errors.phone?.message}
        >
          <input className="input-field" type="tel" {...form.register("phone")} autoComplete="tel" placeholder="+234 ..." />
        </TextQuestion>

        <TextQuestion step="03" label="Email" error={form.formState.errors.email?.message}>
          <input className="input-field" type="email" {...form.register("email")} autoComplete="email" placeholder="name@email.com" />
        </TextQuestion>

        <MultiChoiceQuestion
          step="04"
          name="interest"
          label="Which property are you interested in?"
          hint="Select all that apply"
          options={enquiryInterests}
          register={form.register}
          error={form.formState.errors.interest?.message}
        />
        <ChoiceQuestion
          step="05"
          name="budget"
          label="What is your budget?"
          options={enquiryBudgets}
          register={form.register}
          error={form.formState.errors.budget?.message}
        />
        <ChoiceQuestion
          step="06"
          name="purpose"
          label="What is your purpose for buying?"
          options={enquiryPurposes}
          register={form.register}
          error={form.formState.errors.purpose?.message}
        />
        <ChoiceQuestion
          step="07"
          name="source"
          label="How did you hear about us?"
          options={enquirySources}
          register={form.register}
          error={form.formState.errors.source?.message}
        />
      </div>

      <fieldset className="mt-10 rounded-xl border border-bb-border bg-bb-cream/70 p-5">
        <legend className="px-1 text-xs font-bold uppercase tracking-[0.18em] text-bb-bronze-dark">Declaration</legend>
        <label className="mt-2 flex items-start gap-3 text-sm leading-relaxed text-slate-700">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-bb-forest"
            {...form.register("declaration")}
          />
          <span>
            I confirm that the information provided is accurate and I am genuinely interested in exploring a real estate
            investment opportunity with Beyond Borders.
          </span>
        </label>
        {form.formState.errors.declaration?.message && (
          <p className="mt-2 text-xs font-medium text-red-600">{form.formState.errors.declaration.message}</p>
        )}
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-gold !text-xs !uppercase !tracking-wider" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Sending…" : "Submit enquiry"}
        </button>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Beyond Borders, I would like to enquire about a property.")}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-slate-500 hover:text-bb-obsidian"
        >
          Prefer WhatsApp? Message us →
        </a>
      </div>

      <AnimatePresence>
        {status === "error" && error && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function TextQuestion({
  step,
  label,
  error,
  children,
}: {
  step: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline gap-3">
        <span className="font-display text-sm text-bb-bronze-dark">{step}</span>
        <span className="text-sm font-semibold text-bb-obsidian">{label}</span>
      </span>
      <span className="mt-3 block">{children}</span>
      {error && <span className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

function MultiChoiceQuestion<T extends string>({
  step,
  name,
  label,
  hint,
  options,
  register,
  error,
}: {
  step: string;
  name: "interest";
  label: string;
  hint: string;
  options: readonly T[];
  register: ReturnType<typeof useForm<EnquiryFormData>>["register"];
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="flex items-baseline gap-3">
        <span className="font-display text-sm text-bb-bronze-dark">{step}</span>
        <span className="text-sm font-semibold text-bb-obsidian">{label}</span>
      </legend>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-bb-border bg-bb-cream/40 px-3 py-3 text-sm text-slate-700 transition hover:border-bb-bronze/50 has-[:checked]:border-bb-forest has-[:checked]:bg-white"
          >
            <input type="checkbox" value={option} className="h-4 w-4 accent-bb-forest" {...register(name)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </fieldset>
  );
}

function ChoiceQuestion<T extends string>({
  step,
  name,
  label,
  options,
  register,
  error,
}: {
  step: string;
  name: keyof EnquiryFormData;
  label: string;
  options: readonly T[];
  register: ReturnType<typeof useForm<EnquiryFormData>>["register"];
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="flex items-baseline gap-3">
        <span className="font-display text-sm text-bb-bronze-dark">{step}</span>
        <span className="text-sm font-semibold text-bb-obsidian">{label}</span>
      </legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-bb-border bg-bb-cream/40 px-3 py-3 text-sm text-slate-700 transition hover:border-bb-bronze/50 has-[:checked]:border-bb-forest has-[:checked]:bg-white"
          >
            <input type="radio" value={option} className="h-4 w-4 accent-bb-forest" {...register(name)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </fieldset>
  );
}

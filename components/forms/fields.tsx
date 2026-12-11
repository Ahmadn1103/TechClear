"use client";

// Shared building blocks for the HubSpot lead-capture forms (dark theme,
// square corners, WCAG AA contrast, 44px+ touch targets).

import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

export const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

const controlBase =
  "block w-full min-h-[48px] rounded-none border bg-black px-4 py-3 text-base font-light text-white placeholder:text-zinc-400 " +
  "focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " +
  "disabled:opacity-60 disabled:cursor-not-allowed cursor-none";

function controlClass(hasError: boolean) {
  return `${controlBase} ${hasError ? "border-red-300" : "border-zinc-500"}`;
}

type FieldShellProps = {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

function FieldShell({ id, label, optional, error, hint, children }: FieldShellProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-zinc-100">
        {label}
        {optional && <span className="ml-1 font-normal text-zinc-400">(optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className="mb-2 text-sm text-zinc-400">
          {hint}
        </p>
      )}
      {children(describedBy)}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  maxLength?: number;
  inputMode?: "text" | "email" | "tel";
};

export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  required,
  optional,
  error,
  hint,
  maxLength,
  inputMode,
}: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} optional={optional} error={error} hint={hint}>
      {(describedBy) => (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required={required}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          className={controlClass(!!error)}
        />
      )}
    </FieldShell>
  );
}

type TextAreaFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  maxLength?: number;
  rows?: number;
};

export function TextAreaField({
  id,
  name,
  label,
  value,
  onChange,
  required,
  optional,
  error,
  hint,
  maxLength,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} optional={optional} error={error} hint={hint}>
      {(describedBy) => (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          required={required}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          className={`${controlClass(!!error)} resize-y`}
        />
      )}
    </FieldShell>
  );
}

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
};

export function SelectField({
  id,
  name,
  label,
  value,
  onChange,
  options,
  placeholder,
  autoComplete = "off",
  required,
  optional,
  error,
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} optional={optional} error={error}>
      {(describedBy) => (
        <div className="relative">
          <select
            id={id}
            name={name}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            autoComplete={autoComplete}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            aria-required={required || undefined}
            className={`${controlClass(!!error)} appearance-none pr-12`}
          >
            <option value="">{placeholder}</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300"
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="none"
            aria-hidden="true"
          >
            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </FieldShell>
  );
}

// Spam trap. Humans never see or reach it; bots that fill every input do.
// The server drops any submission where "website" is non-empty.
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label htmlFor="website-hp">Leave this field empty</label>
      <input
        id="website-hp"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function SubmitButton({ label, submitting }: { label: string; submitting: boolean }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className="group inline-flex min-h-[48px] w-full items-center justify-between gap-3 rounded-none bg-[#211FFC] px-7 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#3a38ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-start"
    >
      {submitting ? "Sending..." : label}
      {!submitting && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      )}
    </button>
  );
}

// Always-mounted polite live region so screen readers announce changes.
export function FormStatus({ success, error }: { success?: string; error?: string }) {
  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {success && (
        <div className="flex items-start gap-4 border border-zinc-500 bg-white/[0.03] p-6 md:p-8">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-400" aria-hidden="true">
            <Check className="h-5 w-5 text-white" />
          </span>
          <p className="pt-1.5 text-lg font-light leading-relaxed text-white">{success}</p>
        </div>
      )}
      {error && (
        <p className="border border-red-300/60 bg-red-300/5 px-4 py-3 text-sm leading-relaxed text-red-200">{error}</p>
      )}
    </div>
  );
}

export type SubmitOutcome =
  | { ok: true }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

// POSTs JSON to one of the /api/forms/* routes and normalises the result.
export async function postLeadForm(endpoint: string, payload: Record<string, unknown>): Promise<SubmitOutcome> {
  const fallback = `Something went wrong sending your details. Please try again, or email ${CONTACT_EMAIL}.`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        pageUri: window.location.href,
        pageName: document.title,
      }),
    });
    const data: { ok?: boolean; error?: string; fieldErrors?: Record<string, string> } = await res
      .json()
      .catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error || fallback, fieldErrors: data.fieldErrors ?? {} };
  } catch {
    return {
      ok: false,
      error: `We could not reach the server. Check your connection and try again, or email ${CONTACT_EMAIL}.`,
      fieldErrors: {},
    };
  }
}

export const SUCCESS_MESSAGE = "Thanks, we will be in touch soon.";

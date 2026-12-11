"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import {
  EMAIL_PATTERN,
  FormStatus,
  Honeypot,
  SelectField,
  SubmitButton,
  SuccessPanel,
  TextAreaField,
  TextField,
  postLeadForm,
} from "./fields";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";

const BUSINESS_SIZES = ["1 to 5", "6 to 20", "21 to 100", "100+"] as const;

const HEAR_OPTIONS = [
  "Search engine",
  "LinkedIn",
  "Instagram",
  "Referral or word of mouth",
  "DC Chamber of Commerce",
  "Other",
] as const;

type Errors = Record<string, string>;

export default function B2BInquiryForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessSize, setBusinessSize] = useState("");
  const [whatToAutomate, setWhatToAutomate] = useState("");
  const [hearChoice, setHearChoice] = useState("");
  const [hearOther, setHearOther] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState("");

  function resetForm() {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setBusinessName("");
    setBusinessSize("");
    setWhatToAutomate("");
    setHearChoice("");
    setHearOther("");
    setErrors({});
    setFormError("");
    setDone(false);
  }

  function focusFirstInvalid() {
    requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!firstName.trim()) e.firstName = "First name is required.";
    if (!lastName.trim()) e.lastName = "Last name is required.";
    if (!email.trim()) e.email = "Work email is required.";
    else if (!EMAIL_PATTERN.test(email.trim())) e.email = "Enter a valid email address, like name@company.com.";
    if (!businessName.trim()) e.businessName = "Business name is required.";
    if (!businessSize) e.businessSize = "Choose your business size.";
    if (!whatToAutomate.trim()) e.whatToAutomate = "Tell us a little about what you would like to automate.";
    return e;
  }

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (submitting) return;
    setFormError("");

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstInvalid();
      return;
    }

    const howDidYouHear =
      hearChoice === "Other" && hearOther.trim() ? `Other: ${hearOther.trim()}` : hearChoice;

    setSubmitting(true);
    const result = await postLeadForm("/api/forms/b2b", {
      firstName,
      lastName,
      email,
      phone,
      businessName,
      businessSize,
      whatToAutomate,
      howDidYouHear,
      website,
    });
    setSubmitting(false);

    if (result.ok) {
      setDone(true);
      return;
    }
    setErrors(result.fieldErrors);
    setFormError(result.error);
    if (Object.keys(result.fieldErrors).length) focusFirstInvalid();
  }

  return (
    <div className="h-full text-white">
      {done && (
        <SuccessPanel firstName={firstName} email={email.trim()} onReset={resetForm}>
          <p className="text-sm text-zinc-400">Want to talk sooner?</p>
          <DiscoveryCallButton />
        </SuccessPanel>
      )}
      {!done && <FormStatus error={formError} />}
      {!done && (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-busy={submitting}
          className={`relative space-y-5 ${formError ? "mt-5" : ""}`}
        >
          <fieldset disabled={submitting} className="space-y-5 border-0 p-0">
            <legend className="sr-only">Tell us about your business</legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField
                id={id("firstName")}
                name="firstName"
                label="First name"
                value={firstName}
                onChange={setFirstName}
                autoComplete="given-name"
                required
                maxLength={80}
                error={errors.firstName}
              />
              <TextField
                id={id("lastName")}
                name="lastName"
                label="Last name"
                value={lastName}
                onChange={setLastName}
                autoComplete="family-name"
                required
                maxLength={80}
                error={errors.lastName}
              />
            </div>
            <TextField
              id={id("email")}
              name="email"
              type="email"
              inputMode="email"
              label="Work email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              required
              maxLength={254}
              error={errors.email}
            />
            <TextField
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              label="Phone"
              value={phone}
              onChange={setPhone}
              autoComplete="tel"
              optional
              maxLength={25}
              error={errors.phone}
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField
                id={id("businessName")}
                name="businessName"
                label="Business name"
                value={businessName}
                onChange={setBusinessName}
                autoComplete="organization"
                required
                maxLength={120}
                error={errors.businessName}
              />
              <SelectField
                id={id("businessSize")}
                name="businessSize"
                label="Business size"
                value={businessSize}
                onChange={setBusinessSize}
                options={BUSINESS_SIZES}
                placeholder="Select size"
                required
                error={errors.businessSize}
              />
            </div>
            <TextAreaField
              id={id("whatToAutomate")}
              name="whatToAutomate"
              label="What would you like to automate?"
              value={whatToAutomate}
              onChange={setWhatToAutomate}
              required
              maxLength={2000}
              rows={4}
              error={errors.whatToAutomate}
            />
            <SelectField
              id={id("hearChoice")}
              name="howDidYouHearChoice"
              label="How did you hear about us?"
              value={hearChoice}
              onChange={setHearChoice}
              options={HEAR_OPTIONS}
              placeholder="Select an option"
              optional
              error={errors.howDidYouHear}
            />
            {hearChoice === "Other" && (
              <TextField
                id={id("hearOther")}
                name="howDidYouHearOther"
                label="Please tell us where"
                value={hearOther}
                onChange={setHearOther}
                optional
                maxLength={150}
              />
            )}
            <Honeypot value={website} onChange={setWebsite} />
            <div className="pt-1">
              <SubmitButton label="Send inquiry" submitting={submitting} />
            </div>
          </fieldset>
        </form>
      )}
    </div>
  );
}

"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import {
  EMAIL_PATTERN,
  FormStatus,
  Honeypot,
  SubmitButton,
  SuccessPanel,
  TextAreaField,
  TextField,
  postLeadForm,
} from "./fields";

type Errors = Record<string, string>;

export default function BootcampInterestForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState("");

  function focusFirstInvalid() {
    requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!firstName.trim()) e.firstName = "First name is required.";
    if (!lastName.trim()) e.lastName = "Last name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!EMAIL_PATTERN.test(email.trim())) e.email = "Enter a valid email address, like name@company.com.";
    if (!phone.trim()) e.phone = "Phone is required.";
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

    setSubmitting(true);
    const result = await postLeadForm("/api/forms/bootcamp", {
      firstName,
      lastName,
      email,
      phone,
      bootcampGoal: goal,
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
        <SuccessPanel
          firstName={firstName}
          email={email.trim()}
          onReset={() => {
            setFirstName("");
            setLastName("");
            setEmail("");
            setPhone("");
            setGoal("");
            setErrors({});
            setFormError("");
            setDone(false);
          }}
        />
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
            <legend className="sr-only">Register your interest in the PM + AI Flagship Program</legend>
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
              label="Email"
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
              required
              maxLength={25}
              error={errors.phone}
            />
            <TextAreaField
              id={id("goal")}
              name="bootcampGoal"
              label="What are you hoping to get from the program?"
              value={goal}
              onChange={setGoal}
              optional
              maxLength={2000}
              rows={4}
              error={errors.bootcampGoal}
            />
            <Honeypot value={website} onChange={setWebsite} />
            <div className="pt-1">
              <SubmitButton label="Register interest" submitting={submitting} />
            </div>
          </fieldset>
        </form>
      )}
    </div>
  );
}

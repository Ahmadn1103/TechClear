// Lead-capture steps that need SDKs, passed into handleFormRequest
// (lib/hubspot-forms.ts) by the two form routes:
//   saveLeadToCrm   - HubSpot CRM via HUBSPOT_ACCESS_TOKEN, on every submission:
//                     creates/updates the contact with every answer (custom
//                     properties when they exist) and attaches a note holding
//                     the full submission.
//   emailLeadToTeam - Resend: emails the full submission to the team, always.
//   emailLeadConfirmation - Resend: thank-you email to the person who submitted.

import { Resend } from "resend";
import { createContactNote, createOrUpdateContact } from "@/lib/hubspot";
import type { B2BData, BootcampData, FormKind } from "@/lib/hubspot-forms";
import { DISCOVERY_CALL_URL } from "@/lib/site";

const NOTIFY_TO = ["contact@techclear.org"];

function esc(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function titleFor(kind: FormKind): string {
  return kind === "b2b" ? "Website B2B inquiry" : "Website Bootcamp interest";
}

function rows(kind: FormKind, data: B2BData | BootcampData): [string, string][] {
  const base: [string, string][] = [
    ["Lead source", titleFor(kind)],
    ["Name", `${data.firstName} ${data.lastName}`],
    ["Email", data.email],
    ["Phone", data.phone || "Not given"],
  ];
  if (kind === "b2b") {
    const d = data as B2BData;
    return [
      ...base,
      ["Business", d.businessName],
      ["Business size", d.businessSize],
      ["What they want to automate", d.whatToAutomate],
      ["How they heard about us", d.howDidYouHear || "Not given"],
    ];
  }
  const d = data as BootcampData;
  return [...base, ["Goal for the program", d.bootcampGoal || "Not given"]];
}

function toHtml(title: string, items: [string, string][]): string {
  const body = items
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:bold;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:8px 12px;border:1px solid #ddd">${esc(v).replace(/\n/g, "<br />")}</td></tr>`,
    )
    .join("");
  return `<h3>${esc(title)}</h3><table style="border-collapse:collapse">${body}</table>`;
}

// Custom contact properties (internal names). They must exist in HubSpot
// (Settings > Properties > Contact); until they do, the contact is saved with
// the standard properties only, and the note still carries every answer.
function customProperties(kind: FormKind, data: B2BData | BootcampData): Record<string, string> {
  const props: Record<string, string> = { lead_source: titleFor(kind) };
  if (kind === "b2b") {
    const d = data as B2BData;
    props.business_size = d.businessSize;
    props.what_to_automate = d.whatToAutomate;
    if (d.howDidYouHear) props.how_did_you_hear = d.howDidYouHear;
  } else {
    const d = data as BootcampData;
    if (d.bootcampGoal) props.bootcamp_goal = d.bootcampGoal;
  }
  return props;
}

function isMissingPropertyError(err: unknown): boolean {
  const e = err as { code?: number; body?: unknown };
  return e?.code === 400 && JSON.stringify(e.body ?? "").includes("PROPERTY_DOESNT_EXIST");
}

// Runs on every submission: puts each answer on the contact record (in its own
// property when it exists) and adds a note with the full submission, which
// shows on the contact's timeline in HubSpot.
export async function saveLeadToCrm(kind: FormKind, data: B2BData | BootcampData): Promise<boolean> {
  const html = toHtml(titleFor(kind), rows(kind, data));
  if (!process.env.HUBSPOT_ACCESS_TOKEN?.trim()) return false;
  const base = {
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone || undefined,
    company: kind === "b2b" ? (data as B2BData).businessName : undefined,
  };
  try {
    let contact: { id: string };
    try {
      contact = await createOrUpdateContact({ ...base, extra: customProperties(kind, data) });
    } catch (err) {
      if (!isMissingPropertyError(err)) throw err;
      console.warn(
        `[forms/${kind}] Custom contact properties are missing in HubSpot (lead_source, business_size, ` +
          `what_to_automate, how_did_you_hear, bootcamp_goal). Saved standard fields; the note has every answer.`,
      );
      contact = await createOrUpdateContact(base);
    }
    await createContactNote(contact.id, html);
    return true;
  } catch (err) {
    console.error(`[forms/${kind}] HubSpot CRM save failed:`, err);
    return false;
  }
}

export async function emailLeadToTeam(kind: FormKind, data: B2BData | BootcampData): Promise<boolean> {
  const html = toHtml(titleFor(kind), rows(kind, data));
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return false;
  try {
    const resend = new Resend(key);
    const label = kind === "b2b" ? "B2B inquiry" : "Bootcamp interest";
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL?.trim() || "contact@techclear.org",
      to: NOTIFY_TO,
      replyTo: data.email,
      subject: `New website ${label}: ${data.firstName} ${data.lastName}`,
      html: `<div style="font-family:Arial,sans-serif;color:#222">${html}</div>`,
    });
    if (error) {
      console.error(`[forms/${kind}] Email fallback failed:`, error);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[forms/${kind}] Email fallback failed:`, err);
    return false;
  }
}

// Confirmation to the person who submitted (second email per submission).
// Plain, warm copy; no prices or dates. Replies go to the team inbox.
export async function emailLeadConfirmation(kind: FormKind, data: B2BData | BootcampData): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return false;

  const name = esc(data.firstName);
  const isB2B = kind === "b2b";
  const subject = isB2B
    ? "We got your message - Tech Clear"
    : "Thanks for your interest in the PM + AI Flagship Program - Tech Clear";
  const intro = isB2B
    ? "Thanks for reaching out to Tech Clear. We have your details and will get back to you shortly to talk about what you would like to automate."
    : "Thanks for your interest in the PM + AI Flagship Program. We have your details and will follow up with you shortly.";
  const callBlock = isB2B
    ? `<p style="margin:0 0 24px">Want to talk sooner? Pick a time for a free discovery call:</p>
       <p style="margin:0 0 32px"><a href="${DISCOVERY_CALL_URL}" style="display:inline-block;background:#211FFC;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 24px;font-size:14px;letter-spacing:0.5px">Book your free discovery call</a></p>`
    : "";

  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f4f4f7">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f7;padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
        <tr><td style="background:#211FFC;padding:28px 32px;font-family:Arial,sans-serif;font-size:22px;font-weight:bold;color:#ffffff">Tech Clear</td></tr>
        <tr><td style="padding:32px;font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#0B1030">
          <p style="margin:0 0 16px">Hi ${name},</p>
          <p style="margin:0 0 24px">${intro}</p>
          ${callBlock}
          <p style="margin:0 0 4px">Talk soon,</p>
          <p style="margin:0">The Tech Clear team</p>
        </td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid #e6e6ef;font-family:Arial,sans-serif;font-size:13px;color:#5b5f7a">
          Questions? Just reply to this email or write to <a href="mailto:contact@techclear.org" style="color:#211FFC">contact@techclear.org</a>.<br />
          <a href="https://techclear.org" style="color:#211FFC">techclear.org</a>
        </td></tr>
      </table>
    </td></tr>
  </table></body></html>`;

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL?.trim() || "contact@techclear.org",
      to: [data.email],
      replyTo: "contact@techclear.org",
      subject,
      html,
    });
    if (error) {
      console.error(`[forms/${kind}] Confirmation email failed:`, error);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[forms/${kind}] Confirmation email failed:`, err);
    return false;
  }
}

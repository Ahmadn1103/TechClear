// HubSpot Forms API helper + shared server-side handling for the two Phase 1
// lead-capture forms (B2B inquiry, Bootcamp interest). Requirements v2.1,
// "Forms, HubSpot, Calendly".
//
// Every submission goes to the public HubSpot Forms submission endpoint, which
// creates/updates the contact natively and can trigger HubSpot workflows and
// the contact@techclear.org notification (configured by Abdullah in HubSpot).
// No access token is needed for this endpoint.
//
// This file deliberately has no framework imports so it can be unit-tested
// with plain Node.

export const BUSINESS_SIZES = ["1 to 5", "6 to 20", "21 to 100", "100+"] as const;
export type BusinessSize = (typeof BUSINESS_SIZES)[number];

export type FormKind = "b2b" | "bootcamp";

// HubSpot internal property names. Abdullah must create these properties and
// add them as fields on the matching form (see FORM_CONFIG below).
export const HS_FIELDS = {
  firstName: "firstname",
  lastName: "lastname",
  email: "email",
  phone: "phone",
  businessName: "company",
  businessSize: "business_size",
  whatToAutomate: "what_to_automate",
  howDidYouHear: "how_did_you_hear",
  bootcampGoal: "bootcamp_goal",
  leadSource: "lead_source",
} as const;

// lead_source is set server-side only; never read from the client payload.
export const LEAD_SOURCE: Record<FormKind, string> = {
  b2b: "Website B2B inquiry",
  bootcamp: "Website Bootcamp interest",
};

type FormConfig = {
  guidEnv: "HUBSPOT_B2B_FORM_GUID" | "HUBSPOT_BOOTCAMP_FORM_GUID";
  label: string;
};

const FORM_CONFIG: Record<FormKind, FormConfig> = {
  b2b: { guidEnv: "HUBSPOT_B2B_FORM_GUID", label: "B2B inquiry" },
  bootcamp: { guidEnv: "HUBSPOT_BOOTCAMP_FORM_GUID", label: "Bootcamp interest" },
};

// ---------------------------------------------------------------------------
// HubSpot submission
// ---------------------------------------------------------------------------

export type HubSpotField = { name: string; value: string };

export type SubmitHubSpotFormArgs = {
  portalId: string;
  formGuid: string;
  fields: HubSpotField[];
  pageUri?: string;
  pageName?: string;
  hutk?: string;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; status: number; detail: string };

const HUBSPOT_SUBMIT_BASE = "https://api.hsforms.com/submissions/v3/integration/submit";

export async function submitHubSpotForm({
  portalId,
  formGuid,
  fields,
  pageUri,
  pageName,
  hutk,
}: SubmitHubSpotFormArgs): Promise<SubmitResult> {
  const context: Record<string, string> = {};
  if (pageUri) context.pageUri = pageUri;
  if (pageName) context.pageName = pageName;
  if (hutk) context.hutk = hutk;

  const payload = {
    submittedAt: String(Date.now()),
    fields: fields
      .filter((f) => f.value !== "")
      .map((f) => ({ objectTypeId: "0-1", name: f.name, value: f.value })),
    context,
    // legalConsentOptions intentionally omitted: it is only valid when the
    // HubSpot form has GDPR/consent options enabled. Add it if Abdullah turns
    // those on and the site gains a consent checkbox.
  };

  const url = `${HUBSPOT_SUBMIT_BASE}/${encodeURIComponent(portalId)}/${encodeURIComponent(formGuid)}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (res.ok) return { ok: true };
    const detail = (await res.text().catch(() => "")).slice(0, 1000);
    return { ok: false, status: res.status, detail };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      detail: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
    };
  }
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export type FieldErrors = Record<string, string>;

export type B2BData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  businessName: string;
  businessSize: BusinessSize;
  whatToAutomate: string;
  howDidYouHear: string;
};

export type BootcampData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bootcampGoal: string;
};

type Validation<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{7,25}$/;

const MAX = {
  name: 80,
  email: 254,
  phone: 25,
  business: 120,
  longText: 2000,
  shortText: 200,
  pageUri: 500,
  pageName: 200,
} as const;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

type Rule = { required?: boolean; max: number; label: string };

function checkText(
  raw: Record<string, unknown>,
  key: string,
  rule: Rule,
  errors: FieldErrors,
): string {
  const value = str(raw[key]);
  if (!value) {
    if (rule.required) errors[key] = `${rule.label} is required.`;
    return "";
  }
  if (value.length > rule.max) {
    errors[key] = `${rule.label} must be ${rule.max} characters or fewer.`;
  }
  return value;
}

function checkContact(raw: Record<string, unknown>, errors: FieldErrors, phoneRequired: boolean) {
  const firstName = checkText(raw, "firstName", { required: true, max: MAX.name, label: "First name" }, errors);
  const lastName = checkText(raw, "lastName", { required: true, max: MAX.name, label: "Last name" }, errors);
  const email = checkText(raw, "email", { required: true, max: MAX.email, label: "Email" }, errors);
  if (email && !errors.email && !EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address, like name@company.com.";
  }
  const phone = checkText(raw, "phone", { required: phoneRequired, max: MAX.phone, label: "Phone" }, errors);
  if (phone && !errors.phone && !PHONE_RE.test(phone)) {
    errors.phone = "Enter a valid phone number, for example (202) 555-0123.";
  }
  return { firstName, lastName, email, phone };
}

export function validateB2B(raw: Record<string, unknown>): Validation<B2BData> {
  const errors: FieldErrors = {};
  const contact = checkContact(raw, errors, false);
  const businessName = checkText(raw, "businessName", { required: true, max: MAX.business, label: "Business name" }, errors);
  const sizeRaw = str(raw.businessSize);
  if (!sizeRaw) {
    errors.businessSize = "Choose your business size.";
  } else if (!(BUSINESS_SIZES as readonly string[]).includes(sizeRaw)) {
    errors.businessSize = "Choose one of the listed business sizes.";
  }
  const whatToAutomate = checkText(raw, "whatToAutomate", { required: true, max: MAX.longText, label: "This field" }, errors);
  const howDidYouHear = checkText(raw, "howDidYouHear", { max: MAX.shortText, label: "This field" }, errors);

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: { ...contact, businessName, businessSize: sizeRaw as BusinessSize, whatToAutomate, howDidYouHear },
  };
}

export function validateBootcamp(raw: Record<string, unknown>): Validation<BootcampData> {
  const errors: FieldErrors = {};
  const contact = checkContact(raw, errors, true);
  const bootcampGoal = checkText(raw, "bootcampGoal", { max: MAX.longText, label: "This field" }, errors);
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { ...contact, bootcampGoal } };
}

// ---------------------------------------------------------------------------
// Field mapping (validated data -> HubSpot fields). lead_source is always
// appended here, server-side.
// ---------------------------------------------------------------------------

export function b2bToHubSpotFields(d: B2BData): HubSpotField[] {
  return [
    { name: HS_FIELDS.firstName, value: d.firstName },
    { name: HS_FIELDS.lastName, value: d.lastName },
    { name: HS_FIELDS.email, value: d.email },
    { name: HS_FIELDS.phone, value: d.phone },
    { name: HS_FIELDS.businessName, value: d.businessName },
    { name: HS_FIELDS.businessSize, value: d.businessSize },
    { name: HS_FIELDS.whatToAutomate, value: d.whatToAutomate },
    { name: HS_FIELDS.howDidYouHear, value: d.howDidYouHear },
    { name: HS_FIELDS.leadSource, value: LEAD_SOURCE.b2b },
  ];
}

export function bootcampToHubSpotFields(d: BootcampData): HubSpotField[] {
  return [
    { name: HS_FIELDS.firstName, value: d.firstName },
    { name: HS_FIELDS.lastName, value: d.lastName },
    { name: HS_FIELDS.email, value: d.email },
    { name: HS_FIELDS.phone, value: d.phone },
    { name: HS_FIELDS.bootcampGoal, value: d.bootcampGoal },
    { name: HS_FIELDS.leadSource, value: LEAD_SOURCE.bootcamp },
  ];
}

// ---------------------------------------------------------------------------
// Rate limiting (simple per-IP, in-memory, per server instance). Good enough
// to blunt casual abuse; HubSpot also rate-limits and dedupes by email.
// ---------------------------------------------------------------------------

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

export function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

export function resetRateLimitForTests() {
  hits.clear();
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function readHutk(req: Request): string | undefined {
  const cookie = req.headers.get("cookie");
  if (!cookie) return undefined;
  const match = cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/);
  if (!match) return undefined;
  const v = decodeURIComponent(match[1]).trim();
  return /^[a-zA-Z0-9]{8,64}$/.test(v) ? v : undefined;
}

function cleanContext(v: unknown, max: number): string | undefined {
  const s = str(v);
  return s ? s.slice(0, max) : undefined;
}

// ---------------------------------------------------------------------------
// Request handler shared by app/api/forms/b2b and app/api/forms/bootcamp.
// ---------------------------------------------------------------------------

const MAX_BODY_BYTES = 20_000;

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function handleFormRequest(req: Request, kind: FormKind): Promise<Response> {
  const { guidEnv, label } = FORM_CONFIG[kind];
  const tag = `[forms/${kind}]`;

  let text: string;
  try {
    text = await req.text();
  } catch {
    return json({ ok: false, error: "Could not read the request." }, 400);
  }
  if (text.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request is too large." }, 413);
  }

  let raw: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    raw = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real users never see or fill "website". Pretend success so bots
  // get no signal, and do not submit anything.
  if (str(raw.website) !== "") {
    return json({ ok: true }, 200);
  }

  const validation = kind === "b2b" ? validateB2B(raw) : validateBootcamp(raw);
  if (!validation.ok) {
    return json(
      { ok: false, error: "Please fix the highlighted fields and try again.", fieldErrors: validation.errors },
      400,
    );
  }

  // Only valid submissions count toward the limit (they are the ones that reach HubSpot).
  if (rateLimited(`${kind}:${clientIp(req)}`)) {
    return json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, 429);
  }

  const portalId = process.env.HUBSPOT_PORTAL_ID?.trim();
  const formGuid = process.env[guidEnv]?.trim();
  if (!portalId || !formGuid) {
    const missing = [!portalId && "HUBSPOT_PORTAL_ID", !formGuid && guidEnv].filter(Boolean).join(", ");
    console.error(
      `${tag} Cannot submit ${label} form to HubSpot: missing environment variable(s): ${missing}. ` +
        `Set them in .env.local / the hosting dashboard and restart. Submission was NOT stored.`,
    );
    return json(
      {
        ok: false,
        error:
          "This form is temporarily unavailable. Please email contact@techclear.org and we will get back to you.",
      },
      503,
    );
  }

  const fields =
    kind === "b2b"
      ? b2bToHubSpotFields(validation.data as B2BData)
      : bootcampToHubSpotFields(validation.data as BootcampData);

  const result = await submitHubSpotForm({
    portalId,
    formGuid,
    fields,
    pageUri: cleanContext(raw.pageUri, MAX.pageUri) ?? cleanContext(req.headers.get("referer"), MAX.pageUri),
    pageName: cleanContext(raw.pageName, MAX.pageName),
    hutk: readHutk(req),
  });

  if (!result.ok) {
    console.error(
      `${tag} HubSpot rejected the ${label} submission (HTTP ${result.status || "network error"}): ${result.detail}. ` +
        `Check that the form GUID is correct and that every submitted field exists on the HubSpot form.`,
    );
    return json(
      {
        ok: false,
        error: "We could not send your details right now. Please try again, or email contact@techclear.org.",
      },
      502,
    );
  }

  return json({ ok: true }, 200);
}

import { handleFormRequest } from "@/lib/hubspot-forms";

export const runtime = "nodejs";

// POST /api/forms/b2b: validates and submits the B2B inquiry to HubSpot Forms.
export async function POST(req: Request) {
  return handleFormRequest(req, "b2b");
}

import { handleFormRequest } from "@/lib/hubspot-forms";

export const runtime = "nodejs";

// POST /api/forms/bootcamp: validates and submits the Bootcamp interest form to HubSpot Forms.
export async function POST(req: Request) {
  return handleFormRequest(req, "bootcamp");
}

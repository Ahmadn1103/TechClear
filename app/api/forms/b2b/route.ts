import { handleFormRequest } from "@/lib/hubspot-forms";
import { emailLeadConfirmation, emailLeadToTeam, saveLeadToCrm } from "@/lib/lead-fallback";

export const runtime = "nodejs";

// POST /api/forms/b2b: validates the B2B inquiry, saves it to HubSpot emails the team and sends the lead a confirmation (Resend).
export async function POST(req: Request) {
  return handleFormRequest(req, "b2b", {
    saveToCrm: saveLeadToCrm,
    notifyTeam: emailLeadToTeam,
    confirmToLead: emailLeadConfirmation,
  });
}

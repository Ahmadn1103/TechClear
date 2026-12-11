import { handleFormRequest } from "@/lib/hubspot-forms";
import { emailLeadConfirmation, emailLeadToTeam, saveLeadToCrm } from "@/lib/lead-fallback";

export const runtime = "nodejs";

// POST /api/forms/bootcamp: validates the Bootcamp interest form, saves it to HubSpot emails the team and sends the lead a confirmation (Resend).
export async function POST(req: Request) {
  return handleFormRequest(req, "bootcamp", {
    saveToCrm: saveLeadToCrm,
    notifyTeam: emailLeadToTeam,
    confirmToLead: emailLeadConfirmation,
  });
}

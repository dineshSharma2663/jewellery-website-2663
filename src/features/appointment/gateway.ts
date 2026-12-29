import type { AppointmentGateway, AppointmentPayload, SubmitResult } from "./types";

/** Posts to this site's own API route. Replace the route's repository, not the form, to go live. */
export const httpAppointmentGateway: AppointmentGateway = {
  async submit(payload: AppointmentPayload): Promise<SubmitResult> {
    try {
      const res = await fetch("/api/appointment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      return (await res.json()) as SubmitResult;
    } catch {
      return { ok: false, kind: "error", message: "We couldn't reach the server. Check your connection and try again, or call or WhatsApp us." };
    }
  },
};

import "server-only";
import type { AppointmentRequest } from "../types";

/** Where accepted bookings go. Implement this for email, a CRM, a sheet or WhatsApp Business. */
export interface AppointmentRepository {
  save(request: AppointmentRequest): Promise<{ reference: string }>;
}

let counter = 0;

/** Demo implementation: logs to the server console and returns a reference. Nothing is stored. */
export const mockAppointmentRepository: AppointmentRepository = {
  async save(request) {
    counter += 1;
    const reference = `RV-DEMO-${String(counter).padStart(4, "0")}`;
    console.info("[demo] appointment request", { reference, interest: request.interest, visitType: request.visitType });
    await new Promise((r) => setTimeout(r, 700));
    return { reference };
  },
};

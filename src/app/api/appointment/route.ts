import { mockAppointmentRepository } from "@/features/appointment/server/repository";
import type { AppointmentPayload, SubmitResult } from "@/features/appointment/types";
import { looksLikeSpam, validateRequest } from "@/features/appointment/validation";

const repository = mockAppointmentRepository;

const str = (value: unknown): string => (typeof value === "string" ? value.slice(0, 3000) : "");

export async function POST(request: Request) {
  let body: Partial<AppointmentPayload>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, kind: "error", message: "The request couldn't be read. Please try again." } satisfies SubmitResult, { status: 400 });
  }

  const data = {
    name: str(body.name),
    phone: str(body.phone),
    email: str(body.email),
    visitType: str(body.visitType),
    interest: str(body.interest),
    preferredDate: str(body.preferredDate),
    message: str(body.message),
    product: str(body.product),
  };

  const errors = validateRequest(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, kind: "validation", errors } satisfies SubmitResult, { status: 422 });
  }

  // Bots get a convincing success and nothing is saved.
  if (looksLikeSpam({ website: str(body.website), elapsedMs: typeof body.elapsedMs === "number" ? body.elapsedMs : 0, message: data.message })) {
    return Response.json({ ok: true, reference: "RV-DEMO-0000" } satisfies SubmitResult);
  }

  try {
    const { reference } = await repository.save(data);
    return Response.json({ ok: true, reference } satisfies SubmitResult);
  } catch {
    return Response.json({ ok: false, kind: "error", message: "Something went wrong on our side. Please call or WhatsApp us." } satisfies SubmitResult, { status: 500 });
  }
}

import type { AppointmentPayload, AppointmentRequest, FieldErrors } from "./types";
import { interests, visitTypes } from "./types";

/** Shared by the browser (instant feedback) and the API route (the real check). */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
export const MIN_FILL_TIME_MS = 2500;

export function validateField(field: keyof AppointmentRequest, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Enter your name.";
      if (v.length < 2) return "Name should be at least 2 characters.";
      return;
    case "phone":
      if (!v) return "Enter a phone number so we can confirm the time.";
      if (!PHONE.test(v)) return "Enter a 10-digit number, or include the country code.";
      return;
    case "email":
      if (v && !EMAIL.test(v)) return "Enter an email like name@example.com, or leave it empty.";
      return;
    case "visitType":
      if (!visitTypes.some((t) => t.value === v)) return "Choose the showroom or a video call.";
      return;
    case "interest":
      if (!interests.some((i) => i.value === v)) return "Choose what you would like to see.";
      return;
    case "preferredDate":
      if (v && !DATE.test(v)) return "Choose a date from the calendar, or leave it empty.";
      return;
    case "message":
      if (v.length > 1500) return "Keep the note under 1,500 characters.";
      return;
    case "product":
      if (v.length > 120) return "That product link looks wrong.";
      return;
  }
}

export function validateRequest(data: AppointmentRequest): FieldErrors {
  const errors: FieldErrors = {};
  (Object.keys(data) as Array<keyof AppointmentRequest>).forEach((field) => {
    const error = validateField(field, data[field] ?? "");
    if (error) errors[field] = error;
  });
  return errors;
}

export function looksLikeSpam(payload: Pick<AppointmentPayload, "website" | "elapsedMs" | "message">): boolean {
  if (payload.website.trim() !== "") return true;
  if (payload.elapsedMs < MIN_FILL_TIME_MS) return true;
  return (payload.message.match(/https?:\/\//g) ?? []).length > 2;
}

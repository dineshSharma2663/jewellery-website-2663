export type AppointmentRequest = {
  name: string;
  phone: string;
  email: string;
  visitType: string;
  interest: string;
  preferredDate: string;
  message: string;
  /** Product slug when the visitor came from a product page. */
  product: string;
};

/** Spam signals sent with the request; never shown to the visitor. */
export type SpamSignals = { website: string; elapsedMs: number };

export type AppointmentPayload = AppointmentRequest & SpamSignals;

export type FieldErrors = Partial<Record<keyof AppointmentRequest, string>>;

export type SubmitResult =
  | { ok: true; reference: string }
  | { ok: false; kind: "validation"; errors: FieldErrors }
  | { ok: false; kind: "error"; message: string };

/** Anything that can deliver a booking: the demo API route, a CRM, WhatsApp Business, email. */
export interface AppointmentGateway {
  submit(payload: AppointmentPayload): Promise<SubmitResult>;
}

export const visitTypes = [
  { value: "store", label: "At the showroom" },
  { value: "video", label: "Video call" },
] as const;

export const interests = [
  { value: "bridal", label: "Bridal jewellery" },
  { value: "polki-kundan", label: "Polki and kundan" },
  { value: "everyday-gold", label: "Everyday gold" },
  { value: "diamonds", label: "Diamonds" },
  { value: "silver", label: "Silver" },
  { value: "men", label: "For men" },
  { value: "custom", label: "A custom design" },
  { value: "exchange", label: "Old gold exchange" },
] as const;

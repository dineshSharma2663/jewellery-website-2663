"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { httpAppointmentGateway } from "./gateway";
import { interests, visitTypes, type AppointmentGateway, type AppointmentRequest, type FieldErrors } from "./types";
import { validateField, validateRequest } from "./validation";

type Status = "idle" | "submitting" | "success" | "error";
type Props = {
  /** Product slug → name, so a link from a product page can say which piece. */
  productNames: Record<string, string>;
  gateway?: AppointmentGateway;
};

const EMPTY: AppointmentRequest = { name: "", phone: "", email: "", visitType: "store", interest: "", preferredDate: "", message: "", product: "" };
const EASE = [0.22, 1, 0.36, 1] as const;
const noop = () => () => {};
/** Read once in the submit handler, never during render. */
const elapsedSince = (start: number) => performance.now() - start;
const readParams = () => window.location.search;

export function AppointmentForm({ productNames, gateway = httpAppointmentGateway }: Props) {
  const search = useSyncExternalStore(noop, readParams, () => "");
  const params = new URLSearchParams(search);
  const requestedProduct = productNames[params.get("product") ?? ""] ? (params.get("product") as string) : "";
  const requestedInterest = interests.some((i) => i.value === params.get("interest")) ? (params.get("interest") as string) : "";

  const [draft, setDraft] = useState<AppointmentRequest>(EMPTY);
  const [dismissedProduct, setDismissedProduct] = useState(false);
  const values: AppointmentRequest = {
    ...draft,
    interest: draft.interest || requestedInterest,
    product: dismissedProduct ? "" : draft.product || requestedProduct,
  };
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AppointmentRequest, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const renderedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    renderedAt.current = performance.now();
  }, []);

  const update = (field: keyof AppointmentRequest, value: string) => {
    setDraft((v) => ({ ...v, [field]: value }));
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  };
  const blur = (field: keyof AppointmentRequest) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateRequest(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, visitType: true, interest: true, preferredDate: true, message: true });
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    const result = await gateway.submit({ ...values, website: honeypot, elapsedMs: elapsedSince(renderedAt.current) });
    if (result.ok) {
      setReference(result.reference);
      setStatus("success");
    } else if (result.kind === "validation") {
      setErrors(result.errors);
      setStatus("idle");
    } else {
      setServerMessage(result.message);
      setStatus("error");
    }
  }

  const announce = (el: HTMLElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  const reset = () => {
    setDraft(EMPTY);
    setDismissedProduct(true);
    setErrors({});
    setTouched({});
    setStatus("idle");
    renderedAt.current = performance.now();
  };

  const props = (field: keyof AppointmentRequest) => ({
    id: `${uid}-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": Boolean(errors[field]) || undefined,
    "aria-describedby": errors[field] ? `${uid}-${field}-error` : undefined,
    onBlur: () => blur(field),
  });

  const visitLabel = visitTypes.find((t) => t.value === values.visitType)?.label.toLowerCase();

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={resultRef}
            tabIndex={-1}
            role="status"
            className="outline-none"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onAnimationStart={() => announce(resultRef.current)}
          >
            <SuccessMark />
            <h3 className="mt-6 text-h2">Your visit is requested</h3>
            <p className="mt-4 max-w-[46ch] text-lead text-muted">
              Thank you, {values.name.split(" ")[0]}. We&rsquo;ll call {values.phone} to confirm a time for your {visitLabel}. Your reference is{" "}
              <span className="tabular font-medium text-ink">{reference}</span>.
            </p>
            <p className="mt-3 text-[0.9rem] text-muted">This is a demo, so no request was actually sent.</p>
            <Button variant="outline" className="mt-8" onClick={reset}>Book another visit</Button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} noValidate onSubmit={onSubmit} aria-busy={status === "submitting"} className="grid gap-6" initial={false} exit={{ opacity: 0 }}>
            {values.product ? (
              <div className="flex items-center justify-between gap-4 rounded-[3px] border border-line bg-surface px-4 py-3 text-[0.95rem]">
                <span>About: <span className="font-medium">{productNames[values.product]}</span></span>
                <button type="button" className="text-[0.88rem] text-muted underline underline-offset-4 hover:text-ink" onClick={() => setDismissedProduct(true)}>Remove</button>
              </div>
            ) : null}

            <fieldset className="grid gap-3">
              <legend className="mb-3 text-[0.95rem] font-medium">How would you like to meet?</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {visitTypes.map((t) => (
                  <label
                    key={t.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-[3px] border px-4 py-3.5 transition-colors",
                      values.visitType === t.value ? "border-metal bg-surface" : "border-line hover:border-ink/35",
                    )}
                  >
                    <input type="radio" name="visitType" value={t.value} checked={values.visitType === t.value} onChange={() => update("visitType", t.value)} className="accent-[var(--color-metal)]" />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Full name" id={`${uid}-name`} error={errors.name}>
                <input type="text" autoComplete="name" className={inputClass(errors.name)} onChange={(e) => update("name", e.target.value)} {...props("name")} />
              </Field>
              <Field label="Phone or WhatsApp" id={`${uid}-phone`} error={errors.phone}>
                <input type="tel" inputMode="tel" autoComplete="tel" className={inputClass(errors.phone)} onChange={(e) => update("phone", e.target.value)} {...props("phone")} />
              </Field>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="What would you like to see?" id={`${uid}-interest`} error={errors.interest}>
                <select className={inputClass(errors.interest)} onChange={(e) => update("interest", e.target.value)} {...props("interest")}>
                  <option value="" disabled>Choose one</option>
                  {interests.map((i) => (
                    <option key={i.value} value={i.value}>{i.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred date" optional id={`${uid}-preferredDate`} error={errors.preferredDate}>
                <input type="date" className={inputClass(errors.preferredDate)} onChange={(e) => update("preferredDate", e.target.value)} {...props("preferredDate")} />
              </Field>
            </div>
            <Field label="Email" optional id={`${uid}-email`} error={errors.email}>
              <input type="email" inputMode="email" autoComplete="email" className={inputClass(errors.email)} onChange={(e) => update("email", e.target.value)} {...props("email")} />
            </Field>
            <Field label="Anything we should prepare?" optional id={`${uid}-message`} error={errors.message}>
              <textarea rows={3} placeholder="Budget, occasion, a photo you liked, or old gold you'd like to exchange" className={cn(inputClass(errors.message), "h-auto resize-y py-3")} onChange={(e) => update("message", e.target.value)} {...props("message")} />
            </Field>

            <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${uid}-website`}>Leave this field empty</label>
              <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <AnimatePresence>
              {status === "error" ? (
                <motion.div
                  ref={resultRef}
                  tabIndex={-1}
                  role="alert"
                  className="rounded-[3px] border border-danger/40 bg-danger/[0.07] p-4 text-[0.95rem] text-danger outline-none"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onAnimationStart={() => announce(resultRef.current)}
                >
                  {serverMessage}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Button type="submit" size="lg" disabled={status === "submitting"} className="min-w-[14rem]">
                {status === "submitting" ? (
                  <>
                    <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-on-metal/25 border-t-on-metal" />
                    Sending
                  </>
                ) : (
                  "Request a visit"
                )}
              </Button>
              <p className="max-w-[34ch] text-[0.85rem] text-muted">
                We use these details only to confirm your visit. See our <a href="/privacy" className="underline underline-offset-4">privacy notice</a>.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, id, error, optional, children }: { label: string; id: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2">
      <label htmlFor={id} className="text-[0.95rem] font-medium">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p key="err" id={`${id}-error`} className="text-[0.88rem] text-danger" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    "h-13 w-full rounded-[3px] border bg-raised px-4 text-base text-ink transition-[border-color,box-shadow] duration-300 placeholder:text-muted/80 focus:outline-none",
    error ? "border-danger/70 focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-danger)_20%,transparent)]" : "border-line hover:border-ink/35 focus:border-metal focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-metal)_28%,transparent)]",
  );
}

function SuccessMark() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="text-metal">
      <motion.circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE }} />
      <motion.path d="M18 29l7 7 13-15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease: EASE }} />
    </svg>
  );
}

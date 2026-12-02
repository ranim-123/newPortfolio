"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
  Send,
} from "lucide-react";
import {
  contactSchema,
  getFieldErrors,
  type ContactField,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type TransmissionStatus =
  | "idle"
  | "sending"
  | "success"
  | "error"
  | "unconfigured";

interface ContactValues {
  name: string;
  email: string;
  message: string;
  website: string;
}

interface ContactApiResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  fields?: Partial<Record<ContactField, string>>;
}

const EMPTY_FORM: ContactValues = {
  name: "",
  email: "",
  message: "",
  website: "",
};

const STATUS_STYLES: Record<
  Exclude<TransmissionStatus, "idle" | "sending">,
  string
> = {
  success: "border-mint/50 bg-mint/5 text-mint",
  error: "border-danger/50 bg-danger/5 text-danger",
  unconfigured: "border-gold/50 bg-gold/5 text-gold",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<TransmissionStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    if (field !== "website" && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }

    if (status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(getFieldErrors(parsed.error));
      setStatus("error");
      setFeedback("Check the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json().catch(() => null)) as
        | ContactApiResponse
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        setFeedback(
          data.message ??
            "Signal received. The mail relay accepted your message.",
        );
        setValues(EMPTY_FORM);
        return;
      }

      if (response.status === 503) {
        setStatus("unconfigured");
        setFeedback(
          data?.error ??
            "Contact transmission is not configured on this deployment yet.",
        );
        return;
      }

      if (data?.fields) setErrors(data.fields);
      setStatus("error");
      setFeedback(
        data?.error ??
          "The signal could not be transmitted. Please try again in a moment.",
      );
    } catch {
      setStatus("error");
      setFeedback(
        "The server could not be reached. Check your connection and try again.",
      );
    }
  };

  const sending = status === "sending";
  const activeStatus =
    status === "success" || status === "error" || status === "unconfigured"
      ? status
      : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-busy={sending}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="form-label">
            <span>
              Player name <span className="text-danger">*</span>
            </span>
            <span className="form-label-index">01</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="terminal-input"
            placeholder="Your name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <p id="contact-name-error" className="form-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="form-label">
            <span>
              Return signal <span className="text-danger">*</span>
            </span>
            <span className="form-label-index">02</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="terminal-input"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <p id="contact-email-error" className="form-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="form-label">
          <span>
            Message <span className="text-danger">*</span>
          </span>
          <span className="form-label-index">
            03 · {values.message.length}/2000
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          className="terminal-input resize-y"
          placeholder="What are we building?"
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-help"
          }
        />
        {errors.message ? (
          <p id="contact-message-error" className="form-error">
            {errors.message}
          </p>
        ) : (
          <p
            id="contact-message-help"
            className="mt-1.5 font-terminal text-[0.88rem] tracking-[0.03em] text-dim"
          >
            Minimum 10 characters. Plain text is fine.
          </p>
        )}
      </div>

      <div
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {activeStatus ? (
        <div
          role={activeStatus === "success" ? "status" : "alert"}
          className={cn(
            "flex items-start gap-3 border-2 p-3 font-terminal text-[0.98rem] leading-relaxed",
            STATUS_STYLES[activeStatus],
          )}
        >
          {activeStatus === "success" ? (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : activeStatus === "unconfigured" ? (
            <Info size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle
              size={17}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs font-terminal text-[0.86rem] leading-relaxed tracking-[0.03em] text-dim">
          Success is only shown after the server mail relay accepts the message.
        </p>
        <button
          type="submit"
          className="pixel-btn shrink-0"
          data-variant="primary"
          data-size="md"
          disabled={sending}
          data-sfx="click"
        >
          {sending ? (
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
          ) : (
            <Send size={14} aria-hidden="true" />
          )}
          <span>{sending ? "Transmitting..." : "Transmit signal"}</span>
        </button>
      </div>
    </form>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { PRIVACY_URL } from "../../(nye)/event";
import { PARTNER, PHONE_TEAM } from "../recruit";
import { Icon, type Audience } from "./shared";

// The signup dialog's form. It posts to /nye/<audience>/signup and shows success only once the
// route says the signup was recorded: staff emailed and, for a partner, the code live in
// Givebutter. The route answers with one of the shapes `read` accepts; anything else is an error.

type FieldName = "firstName" | "lastName" | "email" | "mobile" | "business" | "reward";
const FIELDS: FieldName[] = ["firstName", "lastName", "email", "mobile", "business", "reward"];

type Done = { code?: string; link: string; repeat: boolean };
type Outcome =
  | { kind: "ok"; done: Done }
  | { kind: "invalid"; errors: Partial<Record<FieldName, string>> }
  | { kind: "closed" }
  | { kind: "error" };

export const action = { sales: "Join the phone team", partners: "Get my code" };

const PROBLEMS = {
  closed: "Signups closed when ticket sales ended.",
  error: "We couldn’t finish your signup. Please try again in a minute.",
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function read(json: unknown): Outcome {
  if (!isRecord(json)) return { kind: "error" };
  if (json.status === "ok" && typeof json.link === "string" && typeof json.repeat === "boolean") {
    const code = typeof json.code === "string" ? json.code : undefined;
    return { kind: "ok", done: { code, link: json.link, repeat: json.repeat } };
  }
  if (json.status === "closed") return { kind: "closed" };
  if (json.status === "invalid" && isRecord(json.fieldErrors)) {
    const errors: Partial<Record<FieldName, string>> = {};
    for (const field of FIELDS) {
      const message = json.fieldErrors[field];
      if (typeof message === "string") errors[field] = message;
    }
    if (Object.keys(errors).length > 0) return { kind: "invalid", errors };
  }
  return { kind: "error" };
}

function Field({
  label,
  aside,
  name,
  type = "text",
  autoComplete,
  required = true,
  error,
}: {
  label: string;
  aside?: ReactNode;
  name: FieldName;
  type?: "text" | "tel" | "email";
  autoComplete: string;
  required?: boolean;
  error?: string;
}) {
  const id = `signup-${name}`;
  return (
    <div className={`field ${error ? "is-error" : ""}`}>
      <label className="field-label" htmlFor={id}>
        {label}
        {aside ? <span className="aside">{aside}</span> : null}
      </label>
      <input
        id={id}
        className="input"
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={type === "tel" ? "tel" : type === "email" ? "email" : undefined}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <span id={`${id}-error`} className="field-hint">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function Copy({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // The value stays on screen to select by hand.
    }
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy ${label}`}>
      <Icon name={copied ? "check" : "copy"} />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

function Confirmation({ audience, name, done }: { audience: Audience; name: string; done: Done }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const partner = audience === "partners";
  return (
    <div className="confirmation" role="status">
      <Icon name="check-circle" />
      <h2 className="h2" ref={heading} tabIndex={-1}>
        {done.repeat ? `Welcome back, ${name}!` : `You’re in, ${name}!`}
      </h2>
      {partner && done.code ? (
        <div className="issued">
          <span className="field-label">Your code</span>
          <div className="issued-row">
            <b className="issued-code" style={{ "--chars": done.code.length } as CSSProperties}>
              {done.code}
            </b>
            <Copy label="code" value={done.code} />
          </div>
          <p className="body-s">
            Friends save ${PARTNER.discount.amount} on each ticket or package at checkout.
          </p>
        </div>
      ) : (
        <p>{PHONE_TEAM.followUp}</p>
      )}
      <div className="issued">
        <span className="field-label">{partner ? "Your share link" : "Your sales link"}</span>
        <div className="issued-row">
          <span className="issued-link">{done.link}</span>
          <Copy label="link" value={done.link} />
        </div>
        {!partner && <p className="body-s">Text it to buyers. Tickets bought through it count as yours.</p>}
      </div>
      <p className="caption">
        {done.repeat ? "Same as before." : partner ? "We emailed both to you too." : "We emailed it to you too."}
      </p>
    </div>
  );
}

export default function SignupForm({ audience }: { audience: Audience }) {
  const partner = audience === "partners";
  const [sending, setSending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [name, setName] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const errors = outcome?.kind === "invalid" ? outcome.errors : {};

  useEffect(() => {
    if (outcome?.kind !== "invalid") return;
    const first = FIELDS.find((f) => outcome.errors[f]);
    const target = first && form.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    target?.focus();
  }, [outcome]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "");
    setSending(true);
    setName(value("firstName").trim());
    let next: Outcome;
    try {
      const response = await fetch(`/nye/${audience}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          partner
            ? {
                firstName: value("firstName"),
                lastName: value("lastName"),
                email: value("email"),
                mobile: value("mobile"),
                business: value("business"),
                reward: value("reward"),
                website: value("website"),
              }
            : {
                firstName: value("firstName"),
                email: value("email"),
                mobile: value("mobile"),
                website: value("website"),
              },
        ),
      });
      next = read(await response.json().catch(() => null));
    } catch {
      next = { kind: "error" };
    }
    setOutcome(next);
    setSending(false);
  }

  if (outcome?.kind === "ok") return <Confirmation audience={audience} name={name} done={outcome.done} />;

  const problem = outcome?.kind === "closed" || outcome?.kind === "error" ? PROBLEMS[outcome.kind] : null;

  return (
    <form className="signup" ref={form} onSubmit={submit}>
      <div>
        <h2 className="h2">{partner ? "Get your code" : action.sales}</h2>
        <p className="body-s">
          {partner
            ? "Your code is ready the moment you sign up."
            : `${PHONE_TEAM.followUp} Approved callers get leads on Facebook.`}
        </p>
      </div>
      <div className={partner ? "name-row" : undefined}>
        <Field label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} />
        {partner && <Field label="Last name" name="lastName" autoComplete="family-name" error={errors.lastName} />}
      </div>
      <Field label="Mobile number" name="mobile" type="tel" autoComplete="tel" error={errors.mobile} />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      {partner && (
        <>
          <Field
            label="Business or group"
            aside="Optional"
            name="business"
            autoComplete="organization"
            required={false}
            error={errors.business}
          />
          <fieldset className={errors.reward ? "is-error" : undefined} aria-describedby={errors.reward ? "signup-reward-error" : undefined}>
            <legend className="field-label">Choose one reward</legend>
            <div className="choices">
              {(
                [
                  ["cash", "wallet", `$${PARTNER.cashPerSale} per sale`],
                  ["tickets", "ticket", `Tickets at ${PARTNER.ladder[0].sales}+ sales`],
                ] as const
              ).map(([value, icon, label]) => (
                <label key={value}>
                  <input name="reward" type="radio" value={value} required />
                  <Icon name={icon} />
                  {label}
                </label>
              ))}
            </div>
            {errors.reward ? (
              <span id="signup-reward-error" className="field-hint">
                {errors.reward}
              </span>
            ) : null}
          </fieldset>
        </>
      )}

      {/* The honeypot: people never see it, and bots fill it. */}
      <div className="trap" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">
        {problem ? (
          <div className="alert alert-danger">
            <i className="ph ph-warning-circle alert-icon" aria-hidden="true" />
            <p className="alert-text">{problem}</p>
          </div>
        ) : null}
      </div>

      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? "Sending…" : partner ? action.partners : "Request my invite"}
        {!sending && <Icon name="arrow-right" />}
      </button>
      <p className="caption">
        See our <a href={PRIVACY_URL}>Privacy Notice</a>.
      </p>
    </form>
  );
}

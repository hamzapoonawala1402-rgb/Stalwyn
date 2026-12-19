"use client";

import { useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { FileFieldControl } from "@/components/file-field";
import { gtag_report_conversion, track } from "@/components/track";
import type { DraftFormContent, FormField } from "@/lib/content";
import { downloadFormDraft } from "@/lib/download-draft";

type DraftFormProps = {
  form: DraftFormContent;
  defaults?: Record<string, string>;
};

function fieldId(formId: string, name: string) {
  return `${formId}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function formPostsFile(form: DraftFormContent) {
  return form.fields.some((field) => field.kind === "file");
}

async function readError(response: Response, fallback: string) {
  try {
    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string" &&
      payload.error.trim()
    ) {
      return payload.error;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function Control({
  field,
  formId,
  defaults,
}: {
  field: Exclude<FormField, { kind: "checks" } | { kind: "hidden" } | { kind: "file" }>;
  formId: string;
  defaults?: Record<string, string>;
}) {
  const id = fieldId(formId, field.name);
  const hintId = field.kind === "textarea" && field.hint ? `${id}-hint` : undefined;

  if (field.kind === "select") {
    return (
      <label htmlFor={id}>
        {field.label}
        <select
          id={id}
          name={field.name}
          required={field.required}
          defaultValue={
            defaults?.[field.name] && field.options.includes(defaults[field.name])
              ? defaults[field.name]
              : ""
          }
        >
          <option value="">{field.placeholder}</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.kind === "textarea") {
    return (
      <label className="span" htmlFor={id}>
        {field.label}
        <textarea
          id={id}
          name={field.name}
          required={field.required}
          maxLength={field.maxLength}
          rows={field.rows ?? 4}
          aria-describedby={hintId}
        />
        {field.hint ? <small id={hintId}>{field.hint}</small> : null}
      </label>
    );
  }

  return (
    <label htmlFor={id}>
      {field.label}
      <input
        id={id}
        type={field.kind}
        name={field.name}
        required={field.required}
        autoComplete={field.autoComplete}
        maxLength={field.maxLength}
        min={field.min}
        max={field.max}
        placeholder={field.placeholder}
      />
    </label>
  );
}

export function DraftForm({ form, defaults }: DraftFormProps) {
  const reactId = useId();
  const noteId = `${form.id}-note`;
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const sending = useRef(false);
  const started = useRef(false);
  const reportedConversion = useRef(false);

  function reportSubmitConversion(element: HTMLFormElement | null) {
    if (form.delivery !== "email" || reportedConversion.current || sending.current) return;
    if (!element?.checkValidity()) return;
    reportedConversion.current = true;
    gtag_report_conversion();
  }

  function onSubmitClick(event: MouseEvent<HTMLButtonElement>) {
    reportSubmitConversion(event.currentTarget.form);
  }

  function onFocus() {
    if (started.current) return;
    started.current = true;
    track(form.id === "employer-form" ? "enquiry_form_start" : "application_form_start", {
      form: form.id,
      page: window.location.pathname,
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const element = event.currentTarget;

    if (!element.checkValidity()) {
      element.reportValidity();
      setStatus("Please complete the highlighted fields.");
      const invalid = element.querySelector<HTMLElement>(":invalid");
      invalid?.focus();
      return;
    }

    if (form.delivery !== "email") {
      downloadFormDraft(element, form.filename);
      setStatus("Draft downloaded. It is saved on this device and has not been sent anywhere.");
      return;
    }

    reportSubmitConversion(element);
    sending.current = true;
    setPending(true);
    setStatus("");

    try {
      let response: Response;

      if (formPostsFile(form)) {
        const data = new FormData(element);
        data.set("formId", form.id);
        response = await fetch("/api/enquiry", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
      } else {
        const fields: Record<string, string | string[]> = {};
        const grouped = new Map<string, string[]>();
        let honeypot = "";

        for (const [name, raw] of new FormData(element).entries()) {
          if (typeof raw !== "string") continue;
          if (name === "hp_field") {
            honeypot = raw;
            continue;
          }
          const existing = grouped.get(name);
          if (existing) existing.push(raw);
          else grouped.set(name, [raw]);
        }

        for (const [name, values] of grouped) {
          fields[name] = values.length > 1 ? values : (values[0] ?? "");
        }

        response = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ formId: form.id, fields, hp_field: honeypot }),
        });
      }

      if (!response.ok) {
        const fallback =
          response.status >= 400 && response.status < 500
            ? "Please check the form and try again."
            : (form.sendError ?? "We couldn't send that. Please try again in a moment.");
        setStatus(
          response.status >= 400 && response.status < 500 ? await readError(response, fallback) : fallback,
        );
        return;
      }

      element.reset();
      const source = defaults?.["Source page"] ?? "";
      track(form.id === "employer-form" ? "enquiry_submit" : "application_submit", {
        form: form.id,
        page: window.location.pathname,
        ...(source ? { source } : {}),
      });
      setStatus(form.sentStatus ?? "Sent. It is on its way to info@stalwynworkforce.com.");
    } catch {
      setStatus(form.sendError ?? "We couldn't send that. Please try again in a moment.");
    } finally {
      sending.current = false;
      reportedConversion.current = false;
      setPending(false);
    }
  }

  return (
    <form
      id={form.id}
      className="enquiry"
      aria-describedby={noteId}
      aria-busy={pending}
      onSubmit={onSubmit}
      onFocus={onFocus}
      noValidate={false}
    >
      <p id={noteId} className="form-note">
        {form.note}
      </p>
      {form.fields.map((field) => {
        if (field.kind === "checks") {
          return (
            <fieldset key={field.name} className="duty-checks">
              <legend>{field.legend}</legend>
              <p>{field.hint}</p>
              {field.options.map((option) => {
                const id = `${reactId}-${fieldId(form.id, option)}`;
                return (
                  <label key={option} htmlFor={id}>
                    <input id={id} type="checkbox" name={field.name} value={option} />
                    <span>{option}</span>
                  </label>
                );
              })}
            </fieldset>
          );
        }

        if (field.kind === "hidden") {
          return (
            <input
              key={field.name}
              type="hidden"
              name={field.name}
              defaultValue={defaults?.[field.name] ?? ""}
            />
          );
        }

        if (field.kind === "file") {
          return <FileFieldControl key={field.name} field={field} formId={form.id} />;
        }

        return <Control key={field.name} field={field} formId={form.id} defaults={defaults} />;
      })}
      {form.delivery === "email" ? (
        <label className="hp" aria-hidden="true">
          Leave this blank
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      ) : null}
      <button className="button" type="submit" disabled={pending} onClick={onSubmitClick}>
        {pending ? "Sending…" : form.submitLabel}
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}

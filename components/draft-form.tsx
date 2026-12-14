"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { DraftFormContent, FormField } from "@/lib/content";
import { downloadFormDraft } from "@/lib/download-draft";

type DraftFormProps = {
  form: DraftFormContent;
  initialValues?: Record<string, string>;
};

function fieldId(formId: string, name: string) {
  return `${formId}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function Control({
  field,
  formId,
  initialValues,
}: {
  field: Exclude<FormField, { kind: "checks" }>;
  formId: string;
  initialValues?: Record<string, string>;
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
            initialValues?.[field.name] && field.options.includes(initialValues[field.name])
              ? initialValues[field.name]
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

function renderFields(
  fields: FormField[],
  formId: string,
  reactId: string,
  initialValues?: Record<string, string>,
) {
  return fields.map((field) => {
    if (field.kind === "checks") {
      return (
        <fieldset key={field.name} className="duty-checks">
          <legend>{field.legend}</legend>
          <p>{field.hint}</p>
          {field.options.map((option) => {
            const id = `${reactId}-${fieldId(formId, option)}`;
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

    return <Control key={field.name} field={field} formId={formId} initialValues={initialValues} />;
  });
}

export function DraftForm({ form, initialValues }: DraftFormProps) {
  const reactId = useId();
  const noteId = `${form.id}-note`;
  const moreRef = useRef<HTMLDetailsElement>(null);
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const sending = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const element = event.currentTarget;

    const detailsWereOpen = moreRef.current?.open ?? true;
    if (moreRef.current) moreRef.current.open = true;
    if (!element.checkValidity()) {
      const invalid = element.querySelector<HTMLElement>(":invalid");
      if (invalid && moreRef.current && !moreRef.current.contains(invalid) && !detailsWereOpen) {
        moreRef.current.open = false;
      }
      element.reportValidity();
      setStatus("Please complete the highlighted fields.");
      invalid?.focus();
      return;
    }

    if (form.delivery !== "email") {
      downloadFormDraft(element, form.filename);
      setStatus("Draft downloaded. It is saved on this device and has not been sent anywhere.");
      return;
    }

    sending.current = true;
    setPending(true);
    setStatus("");

    try {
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

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ formId: form.id, fields, hp_field: honeypot }),
      });

      if (!response.ok) {
        setStatus(
          response.status === 400
            ? "Please check the form and try again."
            : (form.sendError ?? "We couldn't send that. Please try again in a moment."),
        );
        return;
      }

      element.reset();
      setStatus(form.sentStatus ?? "Sent. It is on its way to info@stalwynworkforce.com.");
    } catch {
      setStatus(form.sendError ?? "We couldn't send that. Please try again in a moment.");
    } finally {
      sending.current = false;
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
      noValidate={false}
    >
      <p id={noteId} className="form-note">
        {form.note}
      </p>
      {renderFields(
        form.fields.filter((field) => field.section !== "more"),
        form.id,
        reactId,
        initialValues,
      )}
      {form.fields.some((field) => field.section === "more") ? (
        <details className="form-more" ref={moreRef}>
          <summary>Additional staffing details</summary>
          <div className="form-more-fields">
            {renderFields(
              form.fields.filter((field) => field.section === "more"),
              form.id,
              reactId,
              initialValues,
            )}
          </div>
        </details>
      ) : null}
      {form.delivery === "email" ? (
        <label className="hp" aria-hidden="true">
          Leave this blank
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      ) : null}
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Sending…" : form.submitLabel}
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}

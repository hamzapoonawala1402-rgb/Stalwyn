"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import type { FileField } from "@/lib/content";
import { formatByteSize, MAX_UPLOAD_BYTES } from "@/lib/upload";

export function FileFieldControl({ field, formId }: { field: FileField; formId: string }) {
  const id = `${formId}-${field.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const maxBytes = field.maxBytes ?? MAX_UPLOAD_BYTES;
  const missingMessage = `Please choose your ${field.label.toLowerCase()}.`;
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    if (!input || !form) return;

    if (field.required && !input.files?.length) {
      input.setCustomValidity(missingMessage);
    }

    const showIfInvalid = () => {
      if (!input.validity.valid) setError(input.validationMessage || missingMessage);
    };

    const onClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("button, input[type='submit']");
      if (!(button instanceof HTMLButtonElement) || button.type !== "submit") return;
      window.setTimeout(showIfInvalid, 0);
    };

    const onReset = () => {
      window.setTimeout(() => {
        setFile(null);
        setError("");
        setDragOver(false);
        input.setCustomValidity(field.required ? missingMessage : "");
      }, 0);
    };

    form.addEventListener("reset", onReset);
    form.addEventListener("click", onClick);
    input.addEventListener("invalid", showIfInvalid);
    return () => {
      form.removeEventListener("reset", onReset);
      form.removeEventListener("click", onClick);
      input.removeEventListener("invalid", showIfInvalid);
    };
  }, [field.required, missingMessage]);

  function applySelection(input: HTMLInputElement) {
    const next = input.files?.[0];
    if (!next) {
      input.setCustomValidity(field.required ? missingMessage : "");
      setFile(null);
      setError("");
      return;
    }
    if (next.size <= 0) {
      input.value = "";
      const message = "That file is empty. Please choose another file.";
      input.setCustomValidity(message);
      setFile(null);
      setError(message);
      return;
    }
    if (next.size > maxBytes) {
      input.value = "";
      const message = `Please choose a file under ${formatByteSize(maxBytes)}.`;
      input.setCustomValidity(message);
      setFile(null);
      setError(message);
      return;
    }
    input.setCustomValidity("");
    setError("");
    setFile(next);
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    applySelection(event.currentTarget);
  }

  function onDrop(event: DragEvent<HTMLInputElement>) {
    event.preventDefault();
    setDragOver(false);
    const input = event.currentTarget;
    const dropped = event.dataTransfer.files?.[0];
    if (!dropped) return;
    try {
      const transfer = new DataTransfer();
      transfer.items.add(dropped);
      input.files = transfer.files;
    } catch {
      const message = "That file could not be added. Choose it from the file picker instead.";
      input.setCustomValidity(message);
      setFile(null);
      setError(message);
      return;
    }
    applySelection(input);
  }

  function clearFile() {
    const input = inputRef.current;
    if (!input) return;
    input.value = "";
    input.setCustomValidity(field.required ? missingMessage : "");
    setFile(null);
    setError("");
    input.focus();
  }

  const describedBy = [field.hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ");

  return (
    <div className="file-field span">
      <label className="file-label" htmlFor={id}>
        {field.label}
      </label>
      <div className={`file-drop${dragOver ? " is-drag" : ""}${error ? " is-error" : ""}`}>
        {/* Accept is intentionally unset so phones and desktops can attach any file type. */}
        <input
          ref={inputRef}
          id={id}
          className="file-input"
          type="file"
          name={field.name}
          required={field.required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onChange={onChange}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragOver(false);
          }}
          onDrop={onDrop}
        />
        {file ? (
          <span className="file-face">
            <span className="file-name">{file.name}</span>
            <span className="file-size">{formatByteSize(file.size)}</span>
            <span className="file-replace">
              <span className="file-action-wide">Drop a new file to replace it</span>
              <span className="file-action-narrow">Tap to choose a different file</span>
            </span>
          </span>
        ) : (
          <span className="file-face">
            <UploadMark />
            <span className="file-prompt-title">
              <span className="file-action-wide">
                {dragOver ? "Drop to attach" : "Choose a file or drop it here"}
              </span>
              <span className="file-action-narrow">Tap to choose a file</span>
            </span>
            <span className="file-prompt-detail">PDF, Word, a photo, or any other file</span>
          </span>
        )}
      </div>
      {error ? (
        <p id={errorId} className="file-error" role="alert">
          {error}
        </p>
      ) : null}
      {file ? (
        <button className="file-remove" type="button" onClick={clearFile}>
          Remove file
        </button>
      ) : null}
      {field.hint ? <small id={hintId}>{field.hint}</small> : null}
      <span className="file-live" role="status">
        {file ? `Selected ${file.name}, ${formatByteSize(file.size)}.` : ""}
      </span>
    </div>
  );
}

function UploadMark() {
  return (
    <svg className="file-mark" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d="M12 16V5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 8.5 12 4.5 16 8.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5 15.5V18a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18v-2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

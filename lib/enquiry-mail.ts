import { createTransport } from "nodemailer";
import {
  candidateApplication,
  employerEnquiry,
  type ChecksField,
  type DraftFormContent,
  type FileField,
  type FormField,
} from "./content";
import { formatByteSize, MAX_UPLOAD_BYTES, safeContentType, safeUploadName } from "./upload";

export const ENQUIRY_RECIPIENT = "info@stalwynworkforce.com";

const mailForms: Record<
  string,
  { form: DraftFormContent; replyField: string; nameField: string; subjectPrefix: string; heading: string }
> = {
  "employer-form": {
    form: employerEnquiry.form,
    replyField: "Work email",
    nameField: "Company name",
    subjectPrefix: "Staffing enquiry from",
    heading: "Stalwyn Workforce staffing enquiry",
  },
  "candidate-form": {
    form: candidateApplication.form,
    replyField: "Email",
    nameField: "Full name",
    subjectPrefix: "Candidate application from",
    heading: "Stalwyn Workforce candidate application",
  },
};

const failure = {
  ok: false as const,
  status: 400,
  message: "Please check the form and try again.",
};

export type UploadedFile = {
  filename: string;
  contentType: string;
  content: Buffer;
};

export type EnquiryMessage = {
  subject: string;
  text: string;
  replyTo: string;
  attachments?: UploadedFile[];
};

export type ParsedEnquiry =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; message: EnquiryMessage }
  | { ok: false; status: number; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const phonePattern = /^[0-9+().\-\s]+$/;

function isRealDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

function oversized(value: unknown, depth = 0): boolean {
  if (depth > 5) return true;
  if (typeof value === "string") return value.length > 4000;
  if (typeof value === "number" || typeof value === "boolean" || value == null) return false;
  if (Array.isArray(value)) {
    return value.length > 20 || value.some((item) => oversized(item, depth + 1));
  }
  if (isRecord(value)) {
    const keys = Object.keys(value);
    return keys.length > 40 || keys.some((key) => key.length > 120 || oversized(value[key], depth + 1));
  }
  return true;
}

function parseChecks(field: ChecksField, raw: unknown): { ok: true; value: string } | typeof failure {
  if (raw == null || raw === "") return { ok: true, value: "" };
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? [raw] : null;
  if (!list) return failure;
  const picked: string[] = [];
  for (const item of list) {
    if (typeof item !== "string") return failure;
    const value = item.trim();
    if (!value) continue;
    if (!field.options.includes(value)) return failure;
    if (!picked.includes(value)) picked.push(value);
  }
  return { ok: true, value: picked.join("; ") };
}

function parseUpload(
  field: FileField,
  upload: UploadedFile | undefined,
): { ok: true; value: string; attachment?: UploadedFile } | { ok: false; status: number; message: string } {
  if (!upload || upload.content.length === 0) {
    if (!upload && !field.required) return { ok: true, value: "" };
    if (upload && upload.content.length === 0) {
      return { ok: false, status: 400, message: "That file is empty. Please choose another file." };
    }
    return { ok: false, status: 400, message: `Please choose your ${field.label.toLowerCase()}.` };
  }

  const max = field.maxBytes ?? MAX_UPLOAD_BYTES;
  if (upload.content.length > max) {
    return {
      ok: false,
      status: 413,
      message: `Please choose a file under ${formatByteSize(max)}.`,
    };
  }

  const filename = safeUploadName(upload.filename);
  return {
    ok: true,
    value: `${filename} (${formatByteSize(upload.content.length)})`,
    attachment: {
      filename,
      contentType: safeContentType(upload.contentType),
      content: upload.content,
    },
  };
}

function parseField(
  field: FormField,
  raw: unknown,
  upload?: UploadedFile,
): { ok: true; value: string; attachment?: UploadedFile } | { ok: false; status: number; message: string } {
  if (field.kind === "file") return parseUpload(field, upload);
  if (field.kind === "hidden") {
    if (raw == null || raw === "") return { ok: true, value: "" };
    if (typeof raw !== "string") return { ok: true, value: "" };
    const value = raw.trim();
    if (!value) return { ok: true, value: "" };
    if (field.maxLength != null && value.length > field.maxLength) return { ok: true, value: "" };
    if (!/^\/[a-z0-9/-]+$/.test(value)) return { ok: true, value: "" };
    return { ok: true, value };
  }
  if (field.kind === "checks") return parseChecks(field, raw);
  if (Array.isArray(raw)) return failure;

  const value = raw == null ? "" : typeof raw === "string" ? raw.trim() : null;
  if (value == null) return failure;
  if (!value) return field.required ? failure : { ok: true, value: "" };

  const limit = field.kind === "select" ? undefined : field.maxLength;
  if (limit != null && value.length > limit) return failure;

  if (field.kind === "textarea") {
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value)) return failure;
    return { ok: true, value };
  }

  if (/[\u0000-\u001F]/.test(value)) return failure;

  if (field.kind === "select") {
    return field.options.includes(value) ? { ok: true, value } : failure;
  }

  if (field.kind === "email") {
    return emailPattern.test(value) ? { ok: true, value } : failure;
  }

  if (field.kind === "tel") {
    return phonePattern.test(value) ? { ok: true, value } : failure;
  }

  if (field.kind === "number") {
    if (!/^\d+$/.test(value)) return failure;
    const number = Number(value);
    if (!Number.isSafeInteger(number)) return failure;
    if (field.min != null && number < field.min) return failure;
    if (field.max != null && number > field.max) return failure;
    return { ok: true, value };
  }

  if (field.kind === "date") {
    return datePattern.test(value) && isRealDate(value) ? { ok: true, value } : failure;
  }

  return { ok: true, value };
}

export function parseEnquirySubmission(
  body: unknown,
  uploads?: ReadonlyMap<string, UploadedFile>,
): ParsedEnquiry {
  if (!isRecord(body) || oversized(body)) return failure;

  const honeypot = typeof body.hp_field === "string" ? body.hp_field.trim() : "";
  if (honeypot) return { ok: true, honeypot: true };
  if (body.hp_field != null && typeof body.hp_field !== "string") return failure;
  if (!isRecord(body.fields)) return failure;

  const formId = typeof body.formId === "string" ? body.formId : "employer-form";
  const spec = mailForms[formId];
  if (!spec) return failure;

  const lines: string[] = [];
  const attachments: UploadedFile[] = [];
  const unexpected = new Set(uploads?.keys() ?? []);
  let replyTo = "";
  let who = "";

  for (const field of spec.form.fields) {
    if (field.kind === "file") unexpected.delete(field.name);
    const parsed = parseField(field, body.fields[field.name], uploads?.get(field.name));
    if (!parsed.ok) return parsed;
    if (parsed.attachment) attachments.push(parsed.attachment);
    if (!parsed.value) continue;
    lines.push(`${field.name}: ${parsed.value}`);
    if (field.name === spec.replyField) replyTo = parsed.value;
    if (field.name === spec.nameField) who = parsed.value;
  }

  if (unexpected.size > 0 || !replyTo || !who) return failure;

  return {
    ok: true,
    honeypot: false,
    message: {
      subject: `${spec.subjectPrefix} ${who.replace(/\s+/g, " ")}`,
      text: `${spec.heading}\n\n${lines.join("\n\n")}\n`,
      replyTo,
      ...(attachments.length ? { attachments } : {}),
    },
  };
}

type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
};

export function readSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASSWORD?.trim() ?? "";
  const port = Number(process.env.SMTP_PORT ?? "587");
  const from = process.env.SMTP_FROM?.trim() || `Stalwyn Workforce <${ENQUIRY_RECIPIENT}>`;

  if (!host || !user || !pass) return null;
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  if (/[\r\n]/.test(host) || /[\r\n]/.test(user) || /[\r\n]/.test(from)) return null;

  return { host, port, user, pass, from };
}

export async function sendEnquiryEmail(message: EnquiryMessage) {
  const config = readSmtpConfig();
  if (!config) {
    throw new Error("SMTP is not configured");
  }

  const transport = createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    ignoreTLS: process.env.SMTP_IGNORE_TLS === "true",
  });

  await transport.sendMail({
    from: config.from,
    to: ENQUIRY_RECIPIENT,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
    ...(message.attachments?.length
      ? {
          attachments: message.attachments.map((file) => ({
            filename: file.filename,
            content: file.content,
            contentType: file.contentType,
            contentDisposition: "attachment" as const,
          })),
        }
      : {}),
  });
}

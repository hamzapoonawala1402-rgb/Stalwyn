import { NextResponse } from "next/server";
import { parseEnquirySubmission, sendEnquiryEmail, type UploadedFile } from "@/lib/enquiry-mail";
import { formatByteSize, MAX_UPLOAD_BYTES, safeContentType, safeUploadName } from "@/lib/upload";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const JSON_BODY_LIMIT = 32_000;
const MULTIPART_BODY_LIMIT = MAX_UPLOAD_BYTES + 256 * 1024;

function enquiryJson(body: { ok?: true; error?: string }, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "X-Robots-Tag": "noindex, nofollow" },
  });
}

function declaredLength(request: Request) {
  const raw = request.headers.get("content-length");
  if (!raw) return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

function tooLargeMessage() {
  return `Please choose a file under ${formatByteSize(MAX_UPLOAD_BYTES)}.`;
}

const invalid = {
  ok: false as const,
  status: 400,
  message: "Please check the form and try again.",
};

async function readMultipart(formData: FormData): Promise<
  | {
      ok: true;
      body: { formId: string; fields: Record<string, string | string[]>; hp_field: string };
      uploads: Map<string, UploadedFile>;
    }
  | { ok: false; status: number; message: string }
> {
  const grouped = new Map<string, string[]>();
  const uploads = new Map<string, UploadedFile>();
  let formId = "employer-form";
  let honeypot = "";
  let fileCount = 0;

  for (const [name, value] of formData.entries()) {
    if (value instanceof File) {
      if (value.size === 0 && value.name.trim() === "") continue;
      fileCount += 1;
      if (fileCount > 3 || uploads.has(name)) return invalid;
      if (value.size > MAX_UPLOAD_BYTES) {
        return { ok: false, status: 413, message: tooLargeMessage() };
      }
      const content = Buffer.from(await value.arrayBuffer());
      if (content.length === 0) {
        return { ok: false, status: 400, message: "That file is empty. Please choose another file." };
      }
      if (content.length > MAX_UPLOAD_BYTES) {
        return { ok: false, status: 413, message: tooLargeMessage() };
      }
      uploads.set(name, {
        filename: safeUploadName(value.name),
        contentType: safeContentType(value.type),
        content,
      });
      continue;
    }

    if (name === "formId") {
      formId = value;
      continue;
    }
    if (name === "hp_field") {
      honeypot = value;
      continue;
    }
    if (value.length > 4000) return invalid;
    const existing = grouped.get(name);
    if (existing) existing.push(value);
    else grouped.set(name, [value]);
  }

  const fields: Record<string, string | string[]> = {};
  for (const [name, values] of grouped) {
    fields[name] = values.length > 1 ? values : (values[0] ?? "");
  }

  return { ok: true, body: { formId, fields, hp_field: honeypot }, uploads };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const length = declaredLength(request);

  if (contentType.includes("multipart/form-data")) {
    if (length != null && length > MULTIPART_BODY_LIMIT) {
      return enquiryJson({ error: tooLargeMessage() }, 413);
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return enquiryJson({ error: "Please check the form and try again." }, 400);
    }

    const read = await readMultipart(formData);
    if (!read.ok) return enquiryJson({ error: read.message }, read.status);
    return finish(parseEnquirySubmission(read.body, read.uploads));
  }

  if (length != null && length > JSON_BODY_LIMIT) {
    return enquiryJson({ error: "Please check the form and try again." }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return enquiryJson({ error: "Please check the form and try again." }, 400);
  }

  return finish(parseEnquirySubmission(body));
}

async function finish(parsed: ReturnType<typeof parseEnquirySubmission>) {
  if (!parsed.ok) {
    return enquiryJson({ error: parsed.message }, parsed.status);
  }
  if (parsed.honeypot) {
    return enquiryJson({ ok: true });
  }

  try {
    await sendEnquiryEmail(parsed.message);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown error";
    console.error(`Enquiry email failed: ${detail}`);
    return enquiryJson(
      { error: "We couldn't send that enquiry. Please try again in a moment." },
      503,
    );
  }

  return enquiryJson({ ok: true });
}

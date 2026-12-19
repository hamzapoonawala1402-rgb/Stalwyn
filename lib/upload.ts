/** Largest file the job application will attach to its email. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

function roundTenths(value: number) {
  return (Math.round(value * 10) / 10).toString();
}

export function formatByteSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) {
    const kb = bytes / 1024;
    return `${kb >= 10 ? Math.round(kb).toString() : roundTenths(kb)} KB`;
  }
  const mb = bytes / (1024 * 1024);
  return `${mb >= 10 ? Math.round(mb).toString() : roundTenths(mb)} MB`;
}

/** Keep a user-supplied file name safe to put on an email attachment. */
export function safeUploadName(name: string) {
  const base = name.replace(/\\/g, "/").split("/").pop() ?? "";
  const cleaned = base
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[/\\:*?"<>|]/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\.+/, "")
    .slice(0, 120)
    .trim();
  return cleaned || "resume";
}

export function safeContentType(value: string) {
  const type = value.split(";")[0]?.trim().toLowerCase() ?? "";
  if (/^[\w.+-]+\/[\w.+-]+$/.test(type) && type.length <= 120) return type;
  return "application/octet-stream";
}

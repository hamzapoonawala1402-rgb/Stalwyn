import { NextResponse } from "next/server";
import { parseEnquirySubmission, sendEnquiryEmail } from "@/lib/enquiry-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > 32_000) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const parsed = parseEnquirySubmission(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.message }, { status: parsed.status });
  }
  if (parsed.honeypot) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendEnquiryEmail(parsed.message);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown error";
    console.error(`Enquiry email failed: ${detail}`);
    return NextResponse.json(
      { error: "We couldn't send that enquiry. Please try again in a moment." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}

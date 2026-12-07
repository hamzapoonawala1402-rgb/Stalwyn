import { NextResponse } from "next/server";
import { parseEnquirySubmission, sendEnquiryEmail } from "@/lib/enquiry-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function enquiryJson(body: { ok?: true; error?: string }, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "X-Robots-Tag": "noindex, nofollow" },
  });
}

export async function POST(request: Request) {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > 32_000) {
    return enquiryJson({ error: "Please check the form and try again." }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return enquiryJson({ error: "Please check the form and try again." }, 400);
  }

  const parsed = parseEnquirySubmission(body);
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

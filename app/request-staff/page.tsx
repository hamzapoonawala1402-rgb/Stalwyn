import type { Metadata } from "next";
import { EmployerEnquiry } from "@/components/employer-enquiry";
import { SiteShell } from "@/components/site-shell";

const title = "Request Staff | Stalwyn Workforce";
const description =
  "Tell Stalwyn Workforce about your staffing requirement. Temporary, permanent and ad hoc cover for UK employers, handled by the team in Leeds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/request-staff" },
  openGraph: { title, description, url: "/request-staff", locale: "en_GB", type: "website" },
};

type Props = { searchParams: Promise<{ industry?: string }> };

export default async function RequestStaffPage({ searchParams }: Props) {
  const { industry } = await searchParams;
  const initialValues = industry ? { Industry: industry } : undefined;

  return (
    <SiteShell>
      <EmployerEnquiry initialValues={initialValues} />
    </SiteShell>
  );
}

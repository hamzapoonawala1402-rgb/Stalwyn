# Stalwyn Workforce

UK staffing and recruitment site for Stalwyn Workforce, built with Next.js.

The homepage introduces temporary and seasonal staffing, permanent recruitment and ad hoc cover. Services, industries, about, insights, the employer enquiry and job applications each have their own page.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_SITE_URL` to the public origin before deploy so Open Graph images resolve to that domain.

```bash
npm run build
npm run lint
```

## Project structure

- `app/` — App Router entry, layout, metadata, global styles and the enquiry API
- `components/` — header, page sections and the shared form
- `lib/content.ts` — copy, navigation, form fields and structured data
- `lib/download-draft.ts` — builds a text draft when a form is not emailed
- `lib/enquiry-mail.ts` — checks a form submission and emails it
- `public/brand/` — logo
- `public/images/` — photography

## Forms

The business enquiry and the candidate application both post to the site and email the submission to info@stalwynworkforce.com. The candidate application attaches the resume to that email. Any file type is accepted, up to 10 MB. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASSWORD` so the server can send that mail. See `.env.example`. `SMTP_FROM` is optional and must be an address that account is allowed to send as.

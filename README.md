# Stalwyn Workforce

UK staffing and recruitment site for Stalwyn Workforce, built with Next.js.

The page covers temporary and seasonal staffing, permanent recruitment and ad hoc cover, with enquiry and application forms for employers and candidates.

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
- `lib/download-draft.ts` — builds the text file the candidate application downloads
- `lib/enquiry-mail.ts` — checks a business enquiry and emails it
- `public/brand/` — logo
- `public/images/` — photography

## Forms

The business enquiry posts to the site and emails the submission to info@stalwynworkforce.com. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASSWORD` so the server can send that mail. See `.env.example`. `SMTP_FROM` is optional and must be an address that account is allowed to send as.

The candidate application does not post data to a server. Submitting checks the fields, then downloads a `.txt` draft onto the device.

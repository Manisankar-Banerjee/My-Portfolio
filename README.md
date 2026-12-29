# Manisankar Banerjee — Cybersecurity & Cloud Engineering

Portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Local development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```powershell
npm run lint
npm run typecheck
npm run build
```

## Editable portfolio content

Update `src/lib/portfolio-data.ts` to edit the profile, experience, education, skills, projects, achievements, labs, training, learning topics, and MB Tech Solutions capabilities.

Project URLs are intentionally unset until supplied:

- Set `githubUrl` and `liveUrl` only to verified project URLs. Repository actions remain hidden when `githubUrl` is `null`; an unavailable deployment is labeled “Live Demo Coming Soon.”
- Add screenshots under `public/` and put their local paths and alt text in `screenshots`.
- Architecture diagrams are marked illustrative where the actual data flow has not been confirmed.
- Add authorized, non-confidential lab notes to `ctfWriteups`.
- Add only verified industry credentials to `certifications`. Diplomas and CCNA training are listed separately and are not represented as industry certifications.
- Add the MB Tech Solutions company LinkedIn URL to `business.companyLinkedinUrl` when available.

## Resume

The supplied resume is published at:

`public/resume/Manisankar-Banerjee-CV.pdf`

The website downloads it from `/resume/Manisankar-Banerjee-CV.pdf`. Replace that file when the resume is updated, keeping the same destination and filename.

## Contact email configuration

The contact API is `src/app/api/contact/route.ts`. It validates all fields and submits through the Resend HTTP API. The browser never receives the API key. If the required environment variables are missing, the API returns an explicit configuration response and the form offers a pre-filled `mailto:` draft instead. A success response is shown only after Resend accepts the message.

1. Copy `.env.example` to `.env.local`.
2. Add your own `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
3. For production, configure a sender address allowed by Resend. Sending to arbitrary recipients generally requires a verified sending domain. Resend’s `onboarding@resend.dev` test sender is restricted to the Resend account’s verified recipient; it is not a general production sender.
4. Restart the development server after editing environment variables.

Never commit `.env.local` or add API credentials to client-side code. The form can still fall back to a direct email draft before the provider is configured.

## SEO and deployment

The App Router provides Open Graph and Twitter metadata, an MB favicon, `/sitemap.xml`, and `/robots.txt`. `NEXT_PUBLIC_SITE_URL` is optional; the sitemap and metadata URL use Vercel’s generated deployment URL when available and `http://localhost:3000` for local development.

Deploy this portfolio as a **new, independent Vercel project**:

1. Push this repository to its own GitHub repository.
2. In Vercel, import that portfolio repository and create a new project. Do not select, relink, or overwrite the existing Vedavision project.
3. Add the contact variables in the new project’s Vercel Environment Variables. Add `NEXT_PUBLIC_SITE_URL` only if you want to explicitly set the generated Vercel project URL.
4. Deploy using the default Next.js settings. No personal or MB Tech Solutions custom domain is required.

`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` are used when provided by Vercel. Set `NEXT_PUBLIC_SITE_URL` to the standard generated `https://<project>.vercel.app` URL if you want to make the canonical base explicit.

## Details to add before publication

- Resend API key, allowed sender address, and destination inbox.
- Verified project repository/demo URLs, Fasal Setu stack and implemented features, project screenshots, and confirmed architecture details.
- Verified role-specific responsibilities and Jetking/Founder dates, if they should be published.
- Actual industry certifications and evidence/details, if any.
- MB Tech Solutions company LinkedIn page URL.

No client, revenue, project deployment, selection, certification, or employment achievement is claimed without supporting details.

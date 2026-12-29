# Resend email setup

The contact form sends submissions through the Resend Node.js SDK on the server. The Resend API key is read only by the API route and must never use a `NEXT_PUBLIC_` prefix.

## 1. Create a Resend account and API key

1. Create or sign in to an account at [Resend](https://resend.com/).
2. Open **API Keys**, create a key with permission to send email, and copy it once.
3. Keep the key private. Do not commit it, paste it into source files, or expose it in browser code.

## 2. Configure local environment variables

Copy `.env.example` to `.env.local` (the local file is ignored by Git) and set:

```dotenv
RESEND_API_KEY=re_your_real_key
CONTACT_TO_EMAIL=bmanisankar7@gmail.com
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
```

Restart the Next.js development server after changing environment variables. The API returns a configuration error until all three values are set.

## 3. Test locally

Run `npm run dev`, open the portfolio's contact section, and submit the form with valid details. The server must have a valid API key to call Resend. A successful API response means Resend accepted the message; it is not proof that the recipient's mailbox delivered or displayed it.

Resend restricts use of `onboarding@resend.dev` to its onboarding/testing rules, including recipient restrictions. This sender does not authorize arbitrary recipient delivery. Until a sending domain is verified, send only to an address Resend permits for your account.

## 4. Configure Vercel

In the Vercel project, open **Settings → Environment Variables** and add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` for each environment that should send mail. Keep the API key server-only. Redeploy after changing environment variables.

## 5. Set up a custom sending domain later

For production delivery to arbitrary recipients, add and verify a domain in Resend. Publish the DNS records Resend provides, wait for verification, then change `CONTACT_FROM_EMAIL` to an address on that verified domain (for example, `Portfolio Contact <contact@yourdomain.com>`). Update the value in local and Vercel environments and test again.

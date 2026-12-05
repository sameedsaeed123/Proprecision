# Slingshot Consultancy website

A Next.js 15 redesign of the Slingshot Consultancy site (immigration, study abroad and overseas recruitment from Dubai), styled after boundless.com in a gold (#c8a44e), navy (#0a0f1c) and ivory palette.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

- Home with a video hero, pinned-photo scroll sections, testimonials, FAQ and news
- Visa & Immigration: US, UK, Canada, Australia, New Zealand, Europe
- Recruitment: Engineering Works, Facility Management, Civil & Construction, Oil & Gas, Automobile, Hospitality, Health Care
- Investment Programs, English Training Program
- Domestic and International jobs with search and country filters, and an apply form
- Contact with a form and map

All page copy and job listings come from the original site and live in `lib/articles.ts`, `lib/jobs.ts` and `lib/site.ts`.

## Media

All photos and the hero video are stored in `public/media`, compressed (photos are WebP at 44–109 KB each; the video is 386 KB, with a 136 KB version for phones). Everything is free to use: photos from Pexels and Unsplash, and the hero clip from Pexels. To swap a picture, replace the file in `public/media` or edit `media` in `lib/site.ts`.

## Form emails (Zoho Mail)

The job application form (`/apply-job`) and the contact form send an email to `hr@slingshot.ae`. Job applications include the CV as an attachment. The email is sent from `info@slingshot.ae` through Zoho's SMTP server, and replying to it goes straight to the applicant.

### 1. Turn on SMTP in Zoho

1. Sign in at https://mail.zoho.com as `info@slingshot.ae`.
2. Go to **Settings → Mail Accounts → IMAP/POP/SMTP** and make sure **SMTP access** is enabled. An admin can also check this in the Zoho Mail Admin Console under **Users → info@slingshot.ae → Mail Settings**.
3. If the account uses two-factor authentication (recommended), create an app password: https://accounts.zoho.com → **Security → App Passwords → Generate New Password**, name it `Website`, and copy the password. Use it as `SMTP_PASS`. Do not use the normal login password.

### 2. Pick the right SMTP host

Use the host that matches the domain your Zoho account signs in on:

| Zoho account on | SMTP host (paid / organization accounts) | SMTP host (free personal accounts) |
| --- | --- | --- |
| zoho.com | `smtppro.zoho.com` | `smtp.zoho.com` |
| zoho.eu | `smtppro.zoho.eu` | `smtp.zoho.eu` |
| zoho.in | `smtppro.zoho.in` | `smtp.zoho.in` |
| zoho.com.au | `smtppro.zoho.com.au` | `smtp.zoho.com.au` |

A custom domain such as `slingshot.ae` is an organization account, so use the `smtppro` host. Port `465` (SSL) is the default here. Port `587` (STARTTLS) also works.

### 3. Add the environment variables

In Vercel open the project, go to **Settings → Environment Variables**, add these for Production (and Preview if you want to test there), then redeploy:

```
SMTP_HOST=smtppro.zoho.com
SMTP_PORT=465
SMTP_USER=info@slingshot.ae
SMTP_PASS=the-zoho-app-password
MAIL_FROM=info@slingshot.ae
MAIL_TO=hr@slingshot.ae
```

To test locally, put the same lines in `.env.local` (it is git-ignored) and run `npm run dev`.

`MAIL_FROM` must be the same mailbox as `SMTP_USER` (or an alias of it that Zoho lets you send from), otherwise Zoho rejects the email with "Relaying disallowed" or "553 Sender is not allowed".

### 4. Deliverability

Make sure the `slingshot.ae` DNS has the SPF and DKIM records that Zoho shows in **Admin Console → Domains → slingshot.ae → Email Configuration**, plus a DMARC record. Without them, form emails can land in spam.

### 5. Test

Send one application with a small PDF from the live site. It should reach `hr@slingshot.ae` within a minute. If the form says it could not send, check the Vercel function logs for `apply mail failed`. The usual causes are a wrong host region, using the login password instead of an app password, or `MAIL_FROM` not matching `SMTP_USER`.

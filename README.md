# ProPrecision Consultancy website

A Next.js 15 redesign of the ProPrecision Consultancy site (immigration, study abroad and overseas recruitment from Dubai), styled after boundless.com in a gold (#c8a44e), navy (#0a0f1c) and ivory palette.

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

Built as a student assignment. Some photos are linked from boundless.com's CDN for study purposes only and are not licensed for publishing; swap them in `lib/site.ts` (`media`) before any public launch. The hero video is a free Pexels clip.

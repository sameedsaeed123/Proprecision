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

All photos and the hero video are stored in `public/media`, compressed (photos are WebP at 44–109 KB each; the video is 386 KB, with a 136 KB version for phones). Everything is free to use: photos from Pexels and Unsplash, and the hero clip from Pexels. To swap a picture, replace the file in `public/media` or edit `media` in `lib/site.ts`.

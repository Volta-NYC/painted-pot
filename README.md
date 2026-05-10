# Painted Pot Frontend

A polished Next.js/Tailwind rebuild of the Painted Pot public website. The frontend preserves the current live-site content and imagery for pottery painting, classes, camps, private lessons, parties, groups, policies, staff, and to-go offerings while intentionally leaving payment and checkout flows outside this build.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Notes

- Live site assets were downloaded into `public/images`.
- Original content is centralized in `src/lib/content.ts`.
- The app uses static routes plus a catch-all route for the current Painted Pot URL structure.
- External registration, reservation, gift card, and shop links point to the existing systems; no payment UI is implemented here.

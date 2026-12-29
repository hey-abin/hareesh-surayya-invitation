# Hareesh & Surayya wedding invitation

Next.js wedding reception invitation: opening palace gate, music, date reveal, countdown, map and RSVP.

```bash
npm install
npm run dev
```

No environment variables are needed.

- Page: `app/page.js`, styles: `app/globals.css`
- Behaviour, music link and wedding date: `public/invitation.js`
- RSVPs are appended to `data/rsvps.jsonl`. Serverless hosts such as Vercel cannot keep that file, so connect a database in `app/api/rsvp/route.js` before going live.

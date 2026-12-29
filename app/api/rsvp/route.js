import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

const RESPONSES = ['yes', 'maybe', 'no'];
const text = (value, max) => String(value ?? '').trim().slice(0, max);

// Saves each RSVP as one JSON line in /data/rsvps.jsonl.
// A read-only host (e.g. Vercel) needs a database here instead.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  const response = text(body?.response, 10);
  const name = text(body?.name, 80);
  const phone = text(body?.phone, 20);
  if (!RESPONSES.includes(response) || !name || !/^[+\d][\d\s-]{6,}$/.test(phone)) {
    return Response.json({ error: 'Please check your details' }, { status: 400 });
  }

  const guests = response === 'no' ? 0 : Math.min(20, Math.max(1, Math.trunc(Number(body.guests)) || 1));
  const entry = {
    invitation: 'hareesh-surayya',
    response,
    guests,
    name,
    phone,
    message: text(body.message, 500),
    at: new Date().toISOString(),
  };

  try {
    const dir = path.join(process.cwd(), 'data');
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, 'rsvps.jsonl'), `${JSON.stringify(entry)}\n`);
  } catch (error) {
    console.error('RSVP could not be saved', error);
    return Response.json({ error: 'Could not save your RSVP' }, { status: 500 });
  }
  return Response.json({ ok: true });
}

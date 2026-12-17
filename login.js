import { timingSafeEqual } from 'crypto';
import { sign } from './_auth.js';
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return res.status(500).json({ error: 'ADMIN_PASSWORD belum diatur di Vercel' });
  const a = Buffer.from(String(req.body?.password || '')), b = Buffer.from(real);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return res.status(401).json({ error: 'Password salah' });
  res.json({ token: sign() });
}

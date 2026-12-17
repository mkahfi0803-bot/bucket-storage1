import { createHmac, timingSafeEqual } from 'crypto';
const sec = () => process.env.ADMIN_PASSWORD || '';
const mac = t => createHmac('sha256', sec()).update(t).digest('hex');
export const sign = () => { const t = String(Date.now()); return t + '.' + mac(t); };
function ok(req) {
  const [t, h] = String(req.headers.authorization || '').replace('Bearer ', '').split('.');
  if (!sec() || !t || !h || Date.now() - Number(t) > 12 * 3600 * 1000) return false;
  const e = mac(t);
  return h.length === e.length && timingSafeEqual(Buffer.from(h), Buffer.from(e));
}
export function guard(req, res) {
  if (ok(req)) return true;
  res.status(401).json({ error: 'Belum login' });
  return false;
}

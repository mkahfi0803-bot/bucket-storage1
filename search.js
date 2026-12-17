import { guard } from './_auth.js';
import { load, fail } from './_db.js';
export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    const q = String(req.query.q || '').trim().toLowerCase();
    const s = await load();
    const hasil = [];
    if (q) for (const [bucket, b] of Object.entries(s.buckets))
      for (const f of b.files) if (f.name.toLowerCase().includes(q)) hasil.push({ ...f, bucket });
    res.json({ q, hasil });
  } catch (e) { fail(res, e); }
}

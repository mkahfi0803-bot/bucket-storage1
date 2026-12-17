import { guard } from './_auth.js';
import { del } from '@vercel/blob';
import { load, save, fail } from './_db.js';
export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    const s = await load();
    if (req.method === 'GET') return res.json(s);
    if (req.method === 'POST') {
      const n = String(req.body?.name || '').trim();
      if (!n || s.buckets[n]) return res.status(400).json({ error: 'Nama kosong atau sudah dipakai' });
      s.buckets[n] = { folders: [], files: [] };
      await save(s);
      return res.json(s);
    }
    if (req.method === 'DELETE') {
      const b = s.buckets[req.query.name];
      if (b) {
        await Promise.all(b.files.map(f => del(f.url)));
        delete s.buckets[req.query.name];
        await save(s);
      }
      return res.json(s);
    }
    res.status(405).end();
  } catch (e) { fail(res, e); }
}

import { guard } from './_auth.js';
import { put, del } from '@vercel/blob';
import { load, save, fail } from './_db.js';
export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    const s = await load();
    const { bucket, folder = '', name, id } = req.query;
    const b = s.buckets[bucket];
    if (!b) return res.status(404).json({ error: 'Bucket tidak ditemukan' });
    if (req.method === 'POST') {
      const data = req.body;
      if (!Buffer.isBuffer(data) || !data.length) return res.status(400).json({ error: 'File kosong' });
      const type = req.headers['x-type'] || 'application/octet-stream';
      const blob = await put(`${bucket}/${folder}/${Date.now()}-${name}`, data, { access: 'public', contentType: type });
      b.files.push({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), name, folder, url: blob.url, size: data.length, type });
      await save(s);
      return res.json(s);
    }
    if (req.method === 'DELETE') {
      const f = b.files.find(x => x.id === id);
      if (f) { await del(f.url); b.files = b.files.filter(x => x.id !== id); await save(s); }
      return res.json(s);
    }
    res.status(405).end();
  } catch (e) { fail(res, e); }
}

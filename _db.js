import { put, list, del } from '@vercel/blob';
const PREFIX = 'state/';
const SEED = {
  'bucket-akademik': ['Data_Mahasiswa', 'Data_Nilai', 'Kartu_Rencana_Studi', 'Transkrip_Nilai'],
  'bucket-dosen': ['Data_Dosen', 'RPS', 'Materi_Pengajaran'],
  'bucket-materi': ['Materi_Pertemuan', 'Modul_Praktikum', 'Tugas_Mahasiswa'],
  'bucket-administrasi': ['Surat_Masuk', 'Surat_Keluar', 'Laporan_Keuangan'],
  'bucket-arsip': ['Arsip_2024', 'Arsip_2025', 'Arsip_Nilai']
};
// Setiap penyimpanan dibuat sebagai file BARU (nama unik), jadi tidak pernah membaca data lama dari cache.
async function versions() {
  const { blobs } = await list({ prefix: PREFIX });
  return blobs.sort((a, b) => (a.pathname < b.pathname ? 1 : -1));
}
export async function load() {
  const v = await versions();
  if (v.length) {
    const r = await fetch(v[0].url);
    return await r.json();
  }
  const s = { buckets: {} };
  for (const [k, x] of Object.entries(SEED)) s.buckets[k] = { folders: x, files: [] };
  await save(s);
  return s;
}
export async function save(s) {
  const name = PREFIX + String(Date.now()).padStart(15, '0') + '.json';
  await put(name, JSON.stringify(s), { access: 'public', addRandomSuffix: false, contentType: 'application/json' });
  try {
    const v = await versions();
    await Promise.all(v.slice(1).map(b => del(b.url)));
  } catch (e) { /* versi lama gagal dihapus: tidak masalah */ }
}
export const fail = (res, e) => res.status(500).json({ error: String(e.message || e) });

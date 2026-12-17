# Bucket Storage (UAS Cloud Computing)

Aplikasi simulasi Bucket Storage berbasis web untuk institusi pendidikan.

## Struktur
- `public/`  : frontend (index.html, style.css, app.js)
- `api/`     : backend serverless Vercel (buckets, folders, files, search, _db)
- `vercel.json`, `package.json` : konfigurasi

## Cara deploy
1. Upload seluruh isi folder ini ke repo GitHub (Public).
2. Di vercel.com: Add New > Project > pilih repo > Deploy.
3. Di Settings > Environment Variables, tambah `ADMIN_PASSWORD` (password untuk masuk aplikasi).
4. Buka project > tab Storage > buat store **Blob** > Connect ke project.
5. Redeploy, lalu buka link `.vercel.app`.

## Fitur
5 bucket awal + folder bawaan, buat/hapus bucket, buat folder, unggah file
(tombol atau drag and drop; PDF, DOCX, XLSX, JPG; maks. 4 MB), cari file berdasarkan nama.

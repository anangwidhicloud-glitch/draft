# SIPRIMA SOLUSI — Website Company Profile + CMS Lokal

Website React + TypeScript + Vite untuk perusahaan jasa konsultasi dan pendampingan sertifikasi. Seluruh konten utama dapat diedit dari halaman admin tanpa database.

## Menjalankan di VS Code

1. Ekstrak ZIP dan buka folder proyek di VS Code.
2. Buka Terminal di VS Code.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.
5. Halaman admin: `http://localhost:5173/admin/login`.

## Login awal

- Password bawaan: `admin123`
- Salin `.env.example` menjadi `.env`, kemudian ganti password:

```env
VITE_ADMIN_PASSWORD=password-baru-anda
```

Setelah mengubah `.env`, restart `npm run dev`.

## Cara kerja CMS tanpa database

- Konten disimpan di `localStorage` browser.
- Perubahan hanya tersedia pada browser/perangkat yang digunakan untuk mengedit.
- Gunakan tombol **Ekspor** di admin untuk mengunduh cadangan JSON.
- Gunakan tombol **Impor** untuk memindahkan konten ke browser/perangkat lain.
- Tombol **Reset Semua** mengembalikan konten bawaan.

## Catatan penting untuk produksi

Mode ini sesuai untuk demo, penggunaan lokal, atau website yang kontennya dikelola dari satu browser. Karena tidak memakai database/backend:

- password admin hanya penghalang sederhana dan dapat ditemukan pada bundle browser;
- perubahan tidak otomatis tersinkron antarperangkat;
- localStorage dapat terhapus bila data browser dibersihkan;
- deployment statis tidak dapat menulis ulang file JSON sumber secara permanen.

Untuk admin produksi yang aman dan dapat digunakan lintas perangkat, gunakan backend/database atau layanan CMS.

## Build produksi

```bash
npm run build
npm run preview
```

Folder hasil build berada di `dist/` dan dapat diunggah ke hosting statis yang mendukung SPA fallback.

## Teknologi

- React + TypeScript
- Vite
- React Router
- Framer Motion
- AOS
- Lucide React
- CSS responsif tanpa framework UI

## Mengatasi error ETIMEDOUT / registry internal

Versi perbaikan proyek sudah menggunakan registry publik npm. Cara termudah di Windows:

1. Klik dua kali `INSTALL-WINDOWS.bat`.
2. Setelah berhasil, klik dua kali `MULAI-WINDOWS.bat`.

Atau melalui terminal VS Code:

```bash
npm install --registry=https://registry.npmjs.org/
npm run dev
```

Apabila folder `node_modules` berasal dari percobaan sebelumnya, hapus folder tersebut sebelum menjalankan instalasi ulang.

## Nomor WhatsApp bawaan
Nomor WhatsApp bawaan berada di `src/data/defaultContent.ts` pada properti `general.whatsappNumber`.
Nomor kontak yang tampil berada pada properti `contact.phone` di file yang sama.
Versi ini sudah menggunakan `+62 856-4010-0044` (`6285640100044` untuk tautan WhatsApp).

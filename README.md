# HALLO LAUNDRY | Batam (Next.js + TypeScript + Tailwind CSS + PostgreSQL)

## Cara Menjalankan
1. Letakkan logo Anda di `public/logo-hallo-laundry.jpg`.
2. Salin `.env.example` menjadi `.env` lalu isi `DATABASE_URL` PostgreSQL Anda.
3. Jalankan:
   ```bash
   npm install
   npx prisma db push
   npm run dev
   ```
4. Halaman utama: `/` dan riwayat log kontak PostgreSQL: `/admin/inquiries`.

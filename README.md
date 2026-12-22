# SatSet

SatSet adalah portofolio aplikasi ojek online **SatRide** dan pengiriman paket instan **SatSend**. Repositori ini memuat rancangan backend 10 microservice Go serta aplikasi web interaktif untuk demonstrasi.

## Aplikasi web

Folder `web/` berisi Next.js App Router, TypeScript, Tailwind CSS, dan Leaflet. Antarmuka responsif mendukung PWA dengan manifest, ikon, dan service worker untuk penyimpanan aset yang telah dikunjungi. Seluruh transaksi, akun demo, saldo, dan status disimulasikan di browser menggunakan `localStorage`. Data tersimpan pada perangkat dan origin yang sama. Peta memuat tile OpenStreetMap melalui internet.

Fitur utama meliputi pemesanan SatRide dan SatSend, pilihan lokasi Jakarta dan Bandung, estimasi jarak Haversine, promo, SatPay Demo, pelacakan, notifikasi, rating, riwayat, profil, serta visualisasi arsitektur.

## Menjalankan secara lokal

Gunakan Node.js 20.9 atau lebih baru dan npm.

```bash
cd web
npm ci
npm run dev
```

Buka http://localhost:3000. Untuk menguji build produksi gunakan `npm run build` lalu `npm run start`. Jalankan `npm run lint` untuk pemeriksaan lint.

## Demo penumpang dan driver

1. Buka Beranda dan pilih SatRide atau SatSend.
2. Pilih titik jemput dan tujuan melalui lokasi preset atau klik peta. Isi detail dan buat pesanan.
3. Pelacakan otomatis berjalan saat aplikasi terbuka dan mode driver offline. Status juga dapat dilanjutkan manual.
4. Untuk demo dua tab, buka `/driver` pada browser dan origin yang sama. Aktifkan Online sebelum membuat pesanan di tab penumpang, terima order, lalu perbarui status. Perubahan muncul di kedua tab.
5. Setelah selesai, isi rating dan ulasan. Profil menyediakan tombol Reset Data Demo untuk menghapus data lokal.

Akun demo menggunakan identitas lokal tanpa verifikasi identitas. Saldo dan pembayaran adalah simulasi. Garis peta menunjukkan jarak garis lurus, sehingga estimasi tidak mengikuti jaringan jalan.

## Deploy ke Vercel

1. Impor repositori ke Vercel.
2. Atur **Root Directory** ke `web` dan pilih preset Next.js.
3. Gunakan perintah instalasi dan build bawaan Vercel. Tidak diperlukan variabel lingkungan atau layanan backend.
4. Deploy dan buka URL yang diberikan Vercel. Instalasi PWA tersedia melalui browser yang mendukung pada HTTPS.

## Rancangan backend

Folder layanan Go dipertahankan sebagai referensi domain. Rancangan backend menggunakan Docker, Kubernetes, dan Jenkins untuk alur kontainerisasi, orkestrasi, dan CI/CD. Menjalankan aplikasi web tidak memerlukan perangkat tersebut.

| Layanan | Tanggung jawab |
| --- | --- |
| `auth_service` | Identitas login |
| `user_service` | Profil pengguna |
| `driver-service` | Status koneksi dan ketersediaan driver |
| `location-service` | Lokasi dan pencarian driver terdekat |
| `matching-service` | Pencocokan order dan driver |
| `order-service` | Pembuatan dan status order |
| `payment-service` | Transaksi pembayaran |
| `promo_service` | Diskon dan kuota promo |
| `notification` | Pemberitahuan pengguna |
| `rating` | Penilaian dan ulasan driver |

Alur konseptual dimulai dari pengguna membuat order. Lokasi dan matching membantu menemukan driver, pembayaran mencatat transaksi, notifikasi menyampaikan perubahan status, dan rating menyimpan ulasan setelah perjalanan. Implementasi web menjalankan alur simulasi melalui `web/src/lib/satset-api.ts`, yang menjadi batas integrasi untuk backend di masa depan.


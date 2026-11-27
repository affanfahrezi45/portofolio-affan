# Portfolio Website — Muhammad Affan Fahrezi

Website portofolio profesional untuk **Muhammad Affan Fahrezi** (*Frontend Developer*), dirancang dengan standar arsitektur antarmuka modern, responsif, aksesibel, dan berkinerja tinggi.

---

## 🎨 Konsep Desain & Gaya Pewarnaan (#E2D4FF → #C4D6FF → #BDF0F7)

Website ini mengadopsi estetika visual kontemporer yang terinspirasi dari gaya *aurora fluid mesh gradient* dan *frosted glass* (kaca buram):
- **Fluid Aurora Mesh Background**: Perpaduan halus antara:
  - **#E2D4FF** (Soft Pastel Lavender / Lilac) di sisi kiri atas.
  - **#C4D6FF** (Soft Pastel Periwinkle / Baby Blue) di bagian tengah.
  - **#BDF0F7** (Soft Pastel Cyan / Mint Aqua) di sisi kanan bawah.
  - Keseluruhan warna mengalir lembut di atas kanvas bersih (`#F8FAFD`), menciptakan gradasi atmosferik tanpa batas (*seamless & fluid*).
- **Icon Website Biru Langit (Sky Blue Emblem)**:
  - Emblem resmi berbentuk siluet gelombang puncak pegunungan / huruf "A" berwarna **biru langit (*sky blue* `#0EA5E9` / `#38BDF8`)** dengan latar belakang transparan.
  - Terpasang di header **Navbar** mendampingi logo brand `Affan.`.
  - Terpasang sebagai **Favicon** tab browser di bagian atas (`/logo-sky.png`).
- **Frosted Glass Components (`backdrop-blur-md`)**: Seluruh kartu konten, navbar, badge, dan elemen interaktif menggunakan panel kaca transparan putih buram (`bg-white/60` hingga `bg-white/75`) berpadu dengan garis tepi halus (`border-white/80`) dan sudut melengkung modern (`rounded-3xl` & `rounded-2xl`).
- **Deep Indigo / Plum Accent (`from-[#211640] to-[#3B1F66]`)**: Digunakan untuk tombol utama seperti *Hire me*, *Hubungi Saya*, dan tombol *Kirim Pesan →* agar memberikan kontras tinggi yang elegan, tajam, dan profesional seperti referensi Evan Savero.

---

## ✨ Fitur & Interaksi Visual Terbaru

1. **Footer Minimalis Standar Industri (Satu Baris Terpadu & Ringkas)**:
   - Dibuat menjadi **satu kesatuan baris (*single unified horizontal bar*)** tanpa kalimat berulang atau paragraf panjang:
     - **Sisi Kiri**: Hak cipta resmi `© 2026 Muhammad Affan Fahrezi` (tampilan bersih tanpa logo, berfokus pada estetika minimalis modern).
     - **Sisi Kanan**: Tiga icon media sosial resmi berbentuk pil (*LinkedIn*, *GitHub*, *Instagram*) serta tombol halus *Kembali ke Atas*.
   - Rapi, minimalis, dan proporsional sesuai standar industri modern.

2. **Ikon Framework Dinamis di Samping Kanan Foto (Tanpa Box Putih & Berjarak Lega)**:
   - Ke-4 ikon frontend (React, Tailwind CSS, Vue, JavaScript ES6+) tampil murni tanpa kotak putih di belakangnya dengan jarak pemisah longgar dari foto profil (*gap-6* hingga *gap-9*).
   - Animasi dinamis: React berputar 360°, Tailwind mengayun kanan-kiri, Vue berputar berlawanan arah, dan JavaScript mengayun kanan-kiri.

3. **Efek Masuk Website Jelas & Terasa (Sisi Kiri & Kanan Masuk Bersamaan)**:
   - Sisi kiri (judul, teks fokus santai, tombol) dan sisi kanan (foto profil dan ikon framework) meluncur masuk secara bersamaan dari kedua sisi (*simultaneous collision*) saat halaman dibuka.

4. **Teks Fokus Santai Berukuran Kecil**:
   - Menggunakan font santai ramah (*casual script font* **Caveat**) berukuran mungil: `fokus saat ini ~ [frontend developer / react & tailwind / ui/ux]`.

5. **Efek Alam Mini Berwarna Biru Jatuh dari Atas ke Bawah (Khusus Bagian Home)**:
   - Partikel daun mini biru berurat presisi serta kristal embun meluncur jatuh dari atas ke bawah secara lembut di bagian `#home`.

---

## 📂 Struktur Komponen & Halaman

- **`Navbar.jsx`**: Header *sticky frosted glass* memuat icon website biru langit, navigasi (About, Skills, Projects, Contact), tombol aksi *Kolaborasi*, dan efek masuk dari atas.
- **`HeroSection.jsx`**: Beranda perkenalan dengan efek masuk kiri & kanan bersamaan, typing animation santai, partikel alam jatuh, foto profil terbaru, 4 ikon teknologi di samping kanan foto (React, Tailwind, Vue, JavaScript), serta tombol CTA *Ajak Kolaborasi* dan *Lihat Proyek*.
- **`AboutSection.jsx`**: Narasi perjalanan dan dedikasi profesional (dibatasi `max-w-[65ch]` untuk kenyamanan membaca optimal) dengan status *Terbuka untuk Kolaborasi*.
- **`TechMarquee.jsx`**: Marquee horizontal beranimasi halus memuat teknologi frontend (HTML5, CSS3, JavaScript, Tailwind CSS, React, Next.js, Vue.js).
- **`TechCategories.jsx`**: Pengelompokan keahlian terstruktur dalam 4 kategori utama (*Core Web*, *Language (JavaScript ES6+)*, *CSS Framework*, *Framework & Library (React.js, Next.js, Vue.js)*).
- **`ProjectsSection.jsx`**: Showcase 2 proyek unggulan: **FlorisaStoria** (aplikasi cerita pasangan berbasis React.js, animasi kelopak melayang, dan Mode Teduh) & **Lokana Jepara** (katalog & direktori UMKM Bumi Kartini berbasis React.js + Next.js), lengkap dengan pratinjau mockup browser dan dialog perbesar gambar.
- **`ContactSection.jsx`**: Bagian kontak rapi dan modern sesuai referensi (*Lets Connect*), memuat 3 pil media sosial resmi (GitHub, LinkedIn, Instagram) serta formulir pesan interaktif (*Nama, Email, Pesan -> Kirim Pesan →*).
- **`Footer.jsx`**: Footer satu baris terpadu standar industri, memuat hak cipta, icon media sosial (LinkedIn, GitHub, Instagram), dan tombol kembali ke atas.

---

## 🚀 Menjalankan Proyek Secara Lokal

```bash
# Jalankan server pengembangan Vite
npm run dev

# Bangun versi produksi
npm run build

# Preview build produksi
npm run preview
```

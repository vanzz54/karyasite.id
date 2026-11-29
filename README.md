# KaryaSite — Official Website

**KaryaSite** (*Dari Ide Menjadi Website.*) adalah website resmi portfolio dan katalog template jasa pembuatan website untuk UMKM, pemilik bisnis, perusahaan, kreator, freelancer, dan individu.

Dibangun menggunakan **HTML5 semantic**, **CSS3** (Grid & Flexbox), dan **Vanilla JavaScript** murni tanpa framework tambahan.

---

## Struktur Folder

```text
karyasite.id/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── templates.js
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── template-coffee-shop.jpg
│   │   ├── template-company-profile.jpg
│   │   ├── template-fashion-store.jpg
│   │   ├── template-personal-portfolio.jpg
│   │   ├── template-digital-agency.svg
│   │   └── template-product-landing.svg
│   ├── icons/
│   │   └── favicon.svg
│   └── logo/
│       └── karyasite-logo.svg
└── README.md
```

---

## Cara Menjalankan Website Secara Lokal

Anda dapat menjalankan website ini dengan salah satu cara berikut:

1. **Membuka Langsung di Browser**
   Klik dua kali file `index.html` atau buka melalui browser favorit Anda.

2. **Menggunakan VS Code Live Server (Disarankan)**
   - Buka folder project di VS Code.
   - Klik kanan pada `index.html` → pilih **Open with Live Server**.

3. **Menggunakan Local Server via Terminal**
   ```bash
   # Menggunakan Python
   python -m http.server 5500

   # Atau menggunakan Node.js
   npx serve .
   ```
   Lalu buka `http://localhost:5500` di browser.

---

## Cara Mengubah Kontak (WhatsApp, Instagram, Email)

Buka file `js/templates.js` dan ubah objek `SITE_CONFIG`:

```js
window.SITE_CONFIG = {
  brandName: 'KaryaSite',
  whatsappNumber: '6281234567890', // Format internasional tanpa '+' atau spasi
  whatsappDisplay: '+62 812-3456-7890',
  instagramUsername: 'karyasite.id', // Tanpa '@'
  email: 'halo@karyasite.id',
};
```

Semua tombol WhatsApp, link Instagram, dan Email di Navbar, Hero, Services, Modal Detail, Contact, maupun Footer akan diperbarui otomatis.

---

## Cara Menambahkan Template Baru ke Galeri

Buka file `js/templates.js` dan tambahkan objek baru ke dalam array `TEMPLATES_DATA`:

```js
{
  id: 'nama-template-unik',
  name: 'Nama Template Baru',
  category: 'Business', // Pilih: 'Business' | 'Food & Beverage' | 'E-Commerce' | 'Portfolio' | 'Landing Page'
  description: 'Deskripsi singkat mengenai template ini.',
  image: 'assets/images/nama-gambar.jpg',
  demoUrl: 'https://demo.karyasite.id/nama-template', // Kosongkan '' jika demo belum tersedia
  features: [
    'Fitur unggulan pertama',
    'Fitur unggulan kedua',
    'Responsif di semua perangkat',
  ],
  techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
}
```

> **Catatan Live Demo:** Jika `demoUrl` dikosongkan (`''`), tombol **Live Demo** otomatis menampilkan **"Demo Segera Hadir"** dan dinonaktifkan agar tidak ada tautan mati.

---

© 2026 KaryaSite. All Rights Reserved.

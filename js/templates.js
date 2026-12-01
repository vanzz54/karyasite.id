/**
 * KaryaSite — Konfigurasi Terpusat (Kontak, Pricing, Layanan, Portfolio, Template, FAQ)
 * ===================================================================================
 * Ubah kontak, harga paket, layanan, demo portfolio, template, atau FAQ dari satu file ini.
 * Catatan: Pastikan nomor WhatsApp, email, dan Instagram diisi dengan kontak resmi pemilik.
 */

window.SITE_CONFIG = {
  brandName: 'KaryaSite',
  tagline: 'Dari Ide Menjadi Website.',
  siteUrl: 'https://karyasiteid.vercel.app',
  // Format internasional tanpa '+' atau spasi. Ganti dengan nomor WhatsApp resmi KaryaSite:
  whatsappNumber: '6285169843002',
  whatsappDisplay: '+62 851-6984-3002',
  // Username Instagram tanpa '@':
  instagramUsername: 'karyasite.id',
  // Email resmi KaryaSite:
  email: 'karyasite4@gmail.com',
};

window.SERVICES_DATA = [
  {
    id: 'company-profile',
    icon: 'building-2',
    title: 'Company Profile',
    description: 'Bangun citra perusahaan dan UMKM yang kredibel dengan profil usaha, layanan, dan kontak tertata.',
    features: ['Profil usaha, visi & misi', 'Halaman layanan & galeri', 'Integrasi WhatsApp & Google Maps'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Company Profile.',
  },
  {
    id: 'landing-page',
    icon: 'rocket',
    title: 'Landing Page',
    description: 'Halaman promosi terfokus untuk produk, jasa, atau campaign iklan agar konversi lebih maksimal.',
    features: ['Struktur copywriting jelas', 'Tombol CTA strategis', 'Ringan & cepat diakses dari HP'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Landing Page.',
  },
  {
    id: 'online-store',
    icon: 'shopping-bag',
    title: 'Online Store',
    description: 'Toko online modern untuk menampilkan produk, kategori, dan alur pemesanan praktis ke WhatsApp.',
    features: ['Katalog hingga 30 produk', 'Filter kategori & detail produk', 'Keranjang / pemesanan WhatsApp'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Online Store.',
  },
  {
    id: 'portfolio-website',
    icon: 'briefcase',
    title: 'Portfolio Website',
    description: 'Wadah profesional bagi kreator, freelancer, dan pekerja kreatif untuk memamerkan karya terbaik.',
    features: ['Profil diri & keahlian', 'Galeri karya interaktif', 'Tautan kontak & media sosial'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Portfolio Website.',
  },
  {
    id: 'product-catalog',
    icon: 'layout-grid',
    title: 'Product Catalog',
    description: 'Etalase digital rapi untuk menampilkan daftar produk, spesifikasi, dan harga tanpa kerumitan.',
    features: ['Daftar produk terstruktur', 'Informasi spesifikasi & harga', 'Tombol tanya produk via WhatsApp'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Product Catalog.',
  },
  {
    id: 'custom-website',
    icon: 'sliders-horizontal',
    title: 'Custom Website',
    description: 'Solusi website khusus sesuai alur bisnis, kebutuhan fitur unik, dan identitas visual brand Anda.',
    features: ['Desain disesuaikan kebutuhan', 'Struktur halaman fleksibel', 'Harga disesuaikan kompleksitas proyek'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Custom Website.',
  },
];

window.PORTFOLIO_DATA = [
  {
    id: 'demo-restaurant',
    badge: 'DEMO',
    category: 'Restaurant',
    title: 'Website Restoran & Cafe',
    description: 'Konsep website kedai kopi dan restoran dengan menu digital, cerita brand, dan tombol reservasi meja via WhatsApp.',
    image: 'assets/images/template-coffee-shop.jpg',
    previewUrl: 'demos/restaurant.html',
    highlights: ['Menu Digital Terkategori', 'Reservasi WhatsApp', 'Mobile Friendly'],
  },
  {
    id: 'demo-fashion',
    badge: 'DEMO',
    category: 'E-Commerce',
    title: 'Website Toko Pakaian',
    description: 'Konsep toko online fashion dengan lookbook koleksi, filter kategori produk, dan tombol pemesanan cepat.',
    image: 'assets/images/template-fashion-store.jpg',
    previewUrl: 'demos/fashion-store.html',
    highlights: ['Katalog Produk & Filter', 'Detail Ukuran & Harga', 'Order ke WhatsApp'],
  },
  {
    id: 'demo-company',
    badge: 'CONCEPT',
    category: 'Business',
    title: 'Website Company Profile',
    description: 'Konsep website perusahaan modern untuk menampilkan profil bisnis, daftar layanan, dan formulir konsultasi.',
    image: 'assets/images/template-company-profile.jpg',
    previewUrl: 'demos/company-profile.html',
    highlights: ['Profil & Nilai Perusahaan', 'Daftar Layanan Bisnis', 'Formulir Kontak'],
  },
];

window.PRICING_DATA = [
  {
    id: 'starter',
    name: 'Paket Starter',
    price: 'Rp499.000',
    target: 'Usaha kecil dan individu',
    estimate: '3–5 hari kerja',
    featured: false,
    features: [
      '1 halaman landing page',
      'Desain responsif (HP & Desktop)',
      'Informasi bisnis lengkap',
      'Tombol WhatsApp langsung',
      'Formulir kontak sederhana',
      'SEO dasar',
      '2 kali revisi minor',
    ],
    waMessage: 'Halo KaryaSite, saya ingin memilih Paket Starter (Rp499.000) untuk pembuatan website.',
  },
  {
    id: 'business',
    name: 'Paket Business',
    price: 'Rp899.000',
    target: 'UMKM dan bisnis lokal',
    estimate: '5–8 hari kerja',
    featured: true,
    badge: 'Paling Populer',
    features: [
      'Maksimal 5 halaman',
      'Desain sesuai identitas bisnis',
      'Company profile & halaman layanan',
      'Galeri foto / produk',
      'Integrasi WhatsApp',
      'Formulir kontak',
      'SEO dasar',
      '3 kali revisi minor',
    ],
    waMessage: 'Halo KaryaSite, saya ingin memilih Paket Business (Rp899.000) untuk website bisnis saya.',
  },
  {
    id: 'online-store',
    name: 'Paket Online Store',
    price: 'Rp1.499.000',
    target: 'Toko online dan penjual produk',
    estimate: '7–14 hari kerja',
    featured: false,
    features: [
      'Katalog maksimal 30 produk',
      'Kategori produk & detail produk',
      'Keranjang / sistem pemesanan sesuai spesifikasi',
      'Integrasi WhatsApp',
      'Responsive design',
      'SEO dasar',
      '3 kali revisi minor',
    ],
    waMessage: 'Halo KaryaSite, saya ingin memilih Paket Online Store (Rp1.499.000) untuk toko online saya.',
  },
];

window.TEMPLATES_DATA = [
  {
    id: 'restaurant-website',
    name: 'Restaurant & Coffee Shop',
    category: 'Restaurant',
    description: 'Template website modern untuk restoran, kedai kopi, dan bisnis kuliner dengan menu digital.',
    image: 'assets/images/template-coffee-shop.jpg',
    demoUrl: 'demos/restaurant.html',
    features: [
      'Hero banner dengan CTA reservasi atau pesan',
      'Daftar menu makanan & minuman per kategori',
      'Jam operasional & lokasi usaha',
      'Tombol pemesanan langsung via WhatsApp',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Mobile First'],
  },
  {
    id: 'fashion-store-website',
    name: 'Fashion Store Website',
    category: 'E-Commerce',
    description: 'Template katalog dan toko online fashion dengan filter kategori dan keranjang pemesanan.',
    image: 'assets/images/template-fashion-store.jpg',
    demoUrl: 'demos/fashion-store.html',
    features: [
      'Lookbook koleksi terbaru',
      'Filter kategori & detail produk',
      'Keranjang ringkas terhubung ke WhatsApp',
      'Tampilan bersih menonjolkan foto produk',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Responsive Grid'],
  },
  {
    id: 'company-profile-website',
    name: 'Company Profile Website',
    category: 'Business',
    description: 'Template website profesional untuk perusahaan, konsultan, dan layanan B2B.',
    image: 'assets/images/template-company-profile.jpg',
    demoUrl: 'demos/company-profile.html',
    features: [
      'Profil perusahaan, visi, misi, dan keunggulan',
      'Kartu layanan & alur kerja',
      'Formulir kontak & integrasi WhatsApp',
      'Struktur semantic HTML ramah SEO',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'SEO Ready'],
  },
  {
    id: 'personal-portfolio-website',
    name: 'Personal Portfolio Website',
    category: 'Personal',
    description: 'Template untuk freelancer, developer, dan kreator untuk menampilkan karya dan layanan.',
    image: 'assets/images/template-personal-portfolio.jpg',
    demoUrl: '',
    features: [
      'Bagian perkenalan diri & keahlian',
      'Showcase karya dengan detail proyek',
      'Daftar layanan freelance',
      'Tautan media sosial & kontak cepat',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Minimalist UI'],
  },
  {
    id: 'digital-agency-website',
    name: 'Digital Agency & Course',
    category: 'Education',
    description: 'Template modern untuk lembaga kursus, pelatihan digital, maupun agensi edukasi.',
    image: 'assets/images/template-digital-agency.svg',
    demoUrl: '',
    features: [
      'Daftar program kelas atau layanan',
      'Silabus & alur pendaftaran peserta',
      'Bagian FAQ interaktif',
      'CTA pendaftaran langsung ke WhatsApp',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'CSS Grid'],
  },
  {
    id: 'product-landing-page',
    name: 'Product Landing Page',
    category: 'Landing Page',
    description: 'Template promosi satu halaman fokus konversi untuk peluncuran produk atau layanan.',
    image: 'assets/images/template-product-landing.svg',
    demoUrl: '',
    features: [
      'Hero fokus manfaat produk',
      'Highlight fitur & perbandingan paket',
      'FAQ interaktif',
      'CTA strategis di setiap section',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Fast Load'],
  },
];

window.FAQ_DATA = [
  {
    question: 'Berapa biaya pembuatan website?',
    answer:
      'Biaya pembuatan website di KaryaSite tersedia mulai dari Rp499.000 untuk Paket Starter (1 halaman landing page), Rp899.000 untuk Paket Business (maksimal 5 halaman), dan Rp1.499.000 untuk Paket Online Store (katalog hingga 30 produk). Untuk kebutuhan khusus (Custom Website), harga disesuaikan dengan kebutuhan dan kompleksitas proyek.',
  },
  {
    question: 'Berapa lama proses pengerjaan?',
    answer:
      'Estimasi pengerjaan bergantung pada paket yang dipilih dan kelengkapan materi dari Anda: Paket Starter sekitar 3–5 hari kerja, Paket Business sekitar 5–8 hari kerja, dan Paket Online Store sekitar 7–14 hari kerja.',
  },
  {
    question: 'Apakah website bisa dibuka melalui HP?',
    answer:
      'Ya, seluruh website yang dibuat oleh KaryaSite menggunakan desain responsif sehingga tampilannya rapi dan nyaman dibuka melalui smartphone, tablet, maupun komputer desktop.',
  },
  {
    question: 'Apakah domain dan hosting sudah termasuk?',
    answer:
      'Domain dan hosting belum termasuk dalam harga paket kecuali dikonfirmasi dan disepakati sebelumnya. Kami dapat membantu merekomendasikan serta mengarahkan proses setup domain dan hosting sesuai kebutuhan Anda.',
  },
  {
    question: 'Apakah bisa meminta desain khusus?',
    answer:
      'Bisa. Anda dapat mendiskusikan referensi tampilan, warna brand, serta susunan halaman yang diinginkan pada sesi konsultasi. Untuk fitur atau sistem yang lebih kompleks di luar cakupan paket standar, kami akan memberikan penawaran Custom Website secara terpisah.',
  },
  {
    question: 'Apakah tersedia layanan maintenance?',
    answer:
      'Ya, kami menyediakan dukungan penyesuaian atau maintenance setelah website tayang sesuai kesepakatan. Anda bisa menghubungi kami kapan saja jika membutuhkan pembaruan konten atau pengembangan lanjutan.',
  },
  {
    question: 'Bagaimana proses pemesanan?',
    answer:
      'Proses pemesanan dimulai dengan konsultasi via WhatsApp untuk memilih paket dan membahas kebutuhan website. Setelah konsep dan materi disepakati, kami mengerjakan desain dan pengembangan, lalu Anda melakukan review sebelum website diluncurkan.',
  },
  {
    question: 'Apakah bisa melakukan revisi?',
    answer:
      'Tentu. Paket Starter mendapatkan 2 kali revisi minor, sedangkan Paket Business dan Paket Online Store mendapatkan 3 kali revisi minor pada tahap review sebelum website dipublikasikan.',
  },
];

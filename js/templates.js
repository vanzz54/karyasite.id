/**
 * KaryaSite — Konfigurasi Kontak & Data Katalog Template
 * ---------------------------------------------------------------------------
 * Ubah `SITE_CONFIG` untuk mengganti nomor WhatsApp, username Instagram,
 * atau alamat email di seluruh halaman website secara otomatis.
 *
 * Untuk menambahkan template baru, cukup tambahkan objek baru ke dalam
 * array `TEMPLATES_DATA` di bawah ini.
 */

window.SITE_CONFIG = {
  brandName: 'KaryaSite',
  // Gunakan format internasional tanpa tanda '+' atau spasi, misal: '6281234567890'
  whatsappNumber: '6285169843002',
  whatsappDisplay: '+62 851-6984-3002',
  // Username Instagram tanpa '@'
  instagramUsername: 'Karyasite.id',
  email: 'halo@karyasite.id',
};

/**
 * Daftar Template Website KaryaSite
 * ---------------------------------------------------------------------------
 * Properti setiap item:
 * - id          : String unik (slug)
 * - name        : Nama template
 * - category    : 'Business' | 'Food & Beverage' | 'E-Commerce' | 'Portfolio' | 'Landing Page'
 * - description : Deskripsi singkat untuk kartu & modal
 * - image       : Path gambar preview (disarankan rasio 16:10 atau 16:9)
 * - demoUrl     : URL Live Demo (kosongkan '' jika belum tersedia, tombol otomatis
 *                 menampilkan "Demo Segera Hadir" dan dinonaktifkan)
 * - features    : Array daftar fitur utama template
 * - techStack   : Array teknologi yang digunakan
 */
window.TEMPLATES_DATA = [
  {
    id: 'coffee-shop-website',
    name: 'Coffee Shop Website',
    category: 'Food & Beverage',
    description: 'Template website modern untuk kedai kopi dan cafe.',
    image: 'assets/images/template-coffee-shop.jpg',
    demoUrl: '',
    features: [
      'Hero banner dengan CTA reservasi atau pesan',
      'Daftar menu minuman & makanan terstruktur per kategori',
      'Bagian cerita brand & jam operasional kedai',
      'Integrasi lokasi peta & tombol WhatsApp pemesanan',
      'Tampilan responsif optimal di smartphone dan desktop',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Responsive Grid'],
  },
  {
    id: 'company-profile-website',
    name: 'Company Profile Website',
    category: 'Business',
    description: 'Template website profesional untuk perusahaan.',
    image: 'assets/images/template-company-profile.jpg',
    demoUrl: '',
    features: [
      'Halaman profil perusahaan, visi, misi, dan nilai inti',
      'Katalog layanan bisnis dengan kartu interaktif',
      'Bagian portofolio proyek atau studi kasus',
      'Formulir kontak & integrasi WhatsApp bisnis',
      'Struktur semantic HTML ramah SEO',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'SEO Meta'],
  },
  {
    id: 'fashion-store-website',
    name: 'Fashion Store Website',
    category: 'E-Commerce',
    description: 'Template katalog dan toko online fashion.',
    image: 'assets/images/template-fashion-store.jpg',
    demoUrl: '',
    features: [
      'Banner lookbook koleksi terbaru',
      'Grid katalog produk dengan filter kategori fashion',
      'Detail produk dengan pilihan ukuran & warna',
      'Tombol pesan cepat langsung ke WhatsApp admin',
      'Desain editorial minimalis yang menonjolkan foto produk',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Flexbox & Grid'],
  },
  {
    id: 'personal-portfolio-website',
    name: 'Personal Portfolio Website',
    category: 'Portfolio',
    description: 'Template untuk freelancer, developer, dan kreator.',
    image: 'assets/images/template-personal-portfolio.jpg',
    demoUrl: '',
    features: [
      'Bagian perkenalan diri & keahlian utama',
      'Galeri karya atau proyek dengan modal detail',
      'Daftar layanan freelance yang ditawarkan',
      'Tombol unduh CV & tautan media sosial',
      'Animasi scroll halus dan ringan',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Lucide Icons'],
  },
  {
    id: 'digital-agency-website',
    name: 'Digital Agency Website',
    category: 'Business',
    description: 'Template website untuk agensi digital.',
    image: 'assets/images/template-digital-agency.svg',
    demoUrl: '',
    features: [
      'Desain bold & modern berstandar agensi kreatif',
      'Showcase layanan digital & alur kerja tim',
      'Grid studi kasus & hasil karya agensi',
      'Formulir brief proyek untuk calon klien',
      'Navigasi sticky dan transisi antarmuka halus',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'CSS Grid'],
  },
  {
    id: 'product-landing-page',
    name: 'Product Landing Page',
    category: 'Landing Page',
    description: 'Template promosi produk dan layanan.',
    image: 'assets/images/template-product-landing.svg',
    demoUrl: '',
    features: [
      'Struktur copywriting fokus konversi',
      'Highlight fitur unggulan & perbandingan paket',
      'Bagian FAQ interaktif (accordion)',
      'Tombol Call-to-Action strategis di setiap bagian',
      'Ringan dan cepat dimuat untuk kampanye iklan',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Performance Ready'],
  },
];

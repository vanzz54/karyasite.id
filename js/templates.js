/**
 * KaryaSite — Konfigurasi Terpusat (Kontak, Pricing, Layanan, Portfolio, Template, FAQ)
 * ===================================================================================
 * Ubah kontak, harga paket, layanan, demo portfolio, template, atau FAQ dari satu file ini.
 */

window.SITE_CONFIG = {
  brandName: 'KaryaSite',
  tagline: 'Dari Ide Menjadi Website.',
  siteUrl: 'https://karyasiteid.vercel.app',
  // Format internasional tanpa '+' atau spasi:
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
    suitableFor: 'Cocok untuk: Perusahaan, CV/PT, konsultan, dan UMKM berkembang.',
    description: 'Bangun citra bisnis yang kredibel dengan profil usaha, visi misi, layanan, dan kontak yang tertata rapi.',
    features: ['Profil usaha, visi & misi', 'Halaman layanan & galeri', 'Integrasi WhatsApp & lokasi'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Company Profile.',
  },
  {
    id: 'landing-page',
    icon: 'rocket',
    title: 'Landing Page',
    suitableFor: 'Cocok untuk: Promosi produk, jasa lokal, event, dan kampanye iklan.',
    description: 'Halaman promosi satu fokus yang dirancang untuk memudahkan pengunjung memahami penawaran dan langsung menghubungi Anda.',
    features: ['Struktur pesan jelas & terarah', 'Tombol CTA strategis', 'Ringan & cepat diakses dari HP'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Landing Page.',
  },
  {
    id: 'online-store',
    icon: 'shopping-bag',
    title: 'Online Store',
    suitableFor: 'Cocok untuk: Toko fashion, kuliner kemasan, dan penjual produk ritel.',
    description: 'Toko online modern untuk menampilkan produk, kategori, dan alur pemesanan praktis ke WhatsApp.',
    features: ['Katalog hingga 30 produk', 'Filter kategori & detail produk', 'Keranjang / pemesanan WhatsApp'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Online Store.',
  },
  {
    id: 'portfolio-website',
    icon: 'briefcase',
    title: 'Portfolio Website',
    suitableFor: 'Cocok untuk: Freelancer, desainer, fotografer, developer, dan kreator.',
    description: 'Wadah profesional untuk memamerkan karya terbaik, keahlian, dan layanan agar lebih dipercaya calon klien.',
    features: ['Profil diri & keahlian', 'Galeri karya interaktif', 'Tautan kontak & media sosial'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Portfolio Website.',
  },
  {
    id: 'product-catalog',
    icon: 'layout-grid',
    title: 'Product Catalog',
    suitableFor: 'Cocok untuk: UMKM, distributor, supplier, dan usaha grosir/eceran.',
    description: 'Etalase digital rapi untuk menampilkan daftar produk, spesifikasi, dan harga agar mudah dibagikan ke pelanggan.',
    features: ['Daftar produk terstruktur', 'Informasi spesifikasi & harga', 'Tombol tanya produk via WhatsApp'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Website Product Catalog.',
  },
  {
    id: 'custom-website',
    icon: 'sliders-horizontal',
    title: 'Custom Website',
    suitableFor: 'Cocok untuk: Bisnis dengan alur kerja atau kebutuhan fitur khusus.',
    description: 'Solusi website yang dirancang khusus mengikuti kebutuhan struktur halaman, tampilan, dan kompleksitas proyek Anda.',
    features: ['Desain disesuaikan kebutuhan', 'Struktur halaman fleksibel', 'Harga disesuaikan kompleksitas proyek'],
    waMessage: 'Halo KaryaSite, saya ingin konsultasi pembuatan Custom Website.',
  },
];

window.PORTFOLIO_DATA = [
  {
    id: 'demo-restaurant',
    badge: 'DEMO PROJECT',
    category: 'Restoran & Kafe',
    title: 'Website Restoran & Kafe',
    description: 'Konsep website kedai kopi dan restoran dengan menu digital terkategori dan tombol reservasi via WhatsApp.',
    image: 'assets/images/template-coffee-shop.jpg',
    previewUrl: 'demos/restaurant.html',
    highlights: ['Menu Digital Terkategori', 'Reservasi WhatsApp', 'Mobile Friendly'],
  },
  {
    id: 'demo-fashion',
    badge: 'DEMO PROJECT',
    category: 'Toko Pakaian',
    title: 'Website Toko Pakaian',
    description: 'Konsep toko online fashion dengan lookbook koleksi, filter kategori produk, dan simulasi keranjang ke WhatsApp.',
    image: 'assets/images/template-fashion-store.jpg',
    previewUrl: 'demos/fashion-store.html',
    highlights: ['Katalog & Filter Produk', 'Keranjang Ringkas', 'Order ke WhatsApp'],
  },
  {
    id: 'demo-company',
    badge: 'DEMO PROJECT',
    category: 'Company Profile',
    title: 'Website Company Profile',
    description: 'Konsep website perusahaan modern untuk menampilkan profil bisnis, daftar layanan, dan ajakan konsultasi.',
    image: 'assets/images/template-company-profile.jpg',
    previewUrl: 'demos/company-profile.html',
    highlights: ['Profil Perusahaan', 'Daftar Layanan', 'CTA Konsultasi'],
  },
  {
    id: 'demo-catalog',
    badge: 'DEMO PROJECT',
    category: 'Katalog Produk',
    title: 'Website Katalog Produk UMKM',
    description: 'Konsep etalase produk digital dengan filter kategori kemasan, hampers, dan tombol tanya stok via WhatsApp.',
    image: 'assets/images/template-product-landing.svg',
    previewUrl: 'demos/product-catalog.html',
    highlights: ['Filter Kategori', 'Info Spesifikasi & Harga', 'Tanya via WhatsApp'],
  },
  {
    id: 'demo-local-service',
    badge: 'DEMO PROJECT',
    category: 'Bisnis Jasa Lokal',
    title: 'Website Bisnis Jasa Lokal',
    description: 'Konsep landing page usaha jasa lokal dengan daftar layanan terstruktur dan tombol booking jadwal via WhatsApp.',
    image: 'assets/images/template-digital-agency.svg',
    previewUrl: 'demos/local-service.html',
    highlights: ['Daftar Paket Jasa', 'Booking Jadwal', 'Mobile Friendly'],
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
    badge: 'DEMO',
    name: 'Restaurant & Coffee Shop',
    category: 'Restaurant',
    description: 'Konsep website modern untuk restoran, kedai kopi, dan bisnis kuliner dengan menu digital.',
    image: 'assets/images/template-coffee-shop.jpg',
    demoUrl: 'demos/restaurant.html',
    features: [
      'Daftar menu makanan & minuman per kategori',
      'Jam operasional & info reservasi WhatsApp',
      'Tampilan responsif optimal di smartphone',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
  {
    id: 'company-profile-website',
    badge: 'DEMO',
    name: 'Company Profile Website',
    category: 'Business',
    description: 'Konsep website profesional untuk perusahaan, konsultan, dan layanan bisnis.',
    image: 'assets/images/template-company-profile.jpg',
    demoUrl: 'demos/company-profile.html',
    features: [
      'Profil perusahaan, layanan, dan nilai utama',
      'Formulir kontak & integrasi WhatsApp',
      'Struktur semantic HTML ramah SEO',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
  {
    id: 'fashion-store-website',
    badge: 'DEMO',
    name: 'Online Store Fashion',
    category: 'E-Commerce',
    description: 'Konsep katalog dan toko online fashion dengan filter kategori dan keranjang pemesanan.',
    image: 'assets/images/template-fashion-store.jpg',
    demoUrl: 'demos/fashion-store.html',
    features: [
      'Filter kategori & detail produk',
      'Keranjang ringkas terhubung ke WhatsApp',
      'Desain bersih menonjolkan produk',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
  {
    id: 'personal-portfolio-website',
    badge: 'CONCEPT',
    name: 'Personal Portfolio Website',
    category: 'Personal',
    description: 'Konsep desain untuk freelancer, developer, dan kreator untuk menampilkan karya dan layanan.',
    image: 'assets/images/template-personal-portfolio.jpg',
    demoUrl: '',
    features: [
      'Bagian perkenalan diri & keahlian',
      'Showcase karya dengan detail proyek',
      'Tautan media sosial & kontak cepat',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
  {
    id: 'digital-agency-website',
    badge: 'DEMO',
    name: 'Local Service & Agency',
    category: 'Education',
    description: 'Konsep desain modern untuk bisnis jasa lokal, lembaga kursus, atau pelatihan digital.',
    image: 'assets/images/template-digital-agency.svg',
    demoUrl: 'demos/local-service.html',
    features: [
      'Daftar program kelas atau layanan jasa',
      'Alur pendaftaran / booking via WhatsApp',
      'Tata letak bersih & mudah dibaca di HP',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
  {
    id: 'product-landing-page',
    badge: 'DEMO',
    name: 'Product Catalog & Landing',
    category: 'Landing Page',
    description: 'Konsep halaman promosi dan katalog produk fokus konversi untuk UMKM.',
    image: 'assets/images/template-product-landing.svg',
    demoUrl: 'demos/product-catalog.html',
    features: [
      'Highlight produk & filter kategori',
      'Informasi spesifikasi & harga jelas',
      'CTA tanya produk langsung ke WhatsApp',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
  },
];

window.FAQ_DATA = [
  {
    question: 'Berapa biaya pembuatan website?',
    answer:
      'Biaya pembuatan website tersedia mulai dari Rp499.000 untuk Paket Starter (1 halaman landing page), Rp899.000 untuk Paket Business (maksimal 5 halaman), dan Rp1.499.000 untuk Paket Online Store (katalog hingga 30 produk). Untuk Custom Website, harga disesuaikan dengan kebutuhan dan kompleksitas proyek.',
  },
  {
    question: 'Berapa lama pengerjaan website?',
    answer:
      'Estimasi waktu pengerjaan bergantung pada paket dan kelengkapan materi dari Anda: Paket Starter sekitar 3–5 hari kerja, Paket Business sekitar 5–8 hari kerja, dan Paket Online Store sekitar 7–14 hari kerja.',
  },
  {
    question: 'Apakah website responsif?',
    answer:
      'Ya, seluruh website yang dibuat KaryaSite menggunakan desain responsif sehingga nyaman dibuka melalui smartphone, tablet, maupun komputer desktop.',
  },
  {
    question: 'Apakah domain dan hosting termasuk?',
    answer:
      'Domain dan hosting belum termasuk dalam harga paket kecuali dikonfirmasi dan disepakati sebelumnya. Kami dapat membantu mengarahkan proses penyiapan domain dan hosting sesuai kebutuhan Anda.',
  },
  {
    question: 'Apakah pelanggan bisa meminta revisi?',
    answer:
      'Bisa. Paket Starter mendapatkan 2 kali revisi minor, sedangkan Paket Business dan Paket Online Store mendapatkan 3 kali revisi minor pada tahap review sebelum website diluncurkan.',
  },
  {
    question: 'Apakah website dapat dihubungkan dengan WhatsApp?',
    answer:
      'Ya, seluruh paket sudah dilengkapi integrasi tombol WhatsApp dan/atau formulir konsultasi yang langsung mengarahkan pesan pelanggan ke nomor WhatsApp bisnis Anda.',
  },
  {
    question: 'Apakah tersedia website custom?',
    answer:
      'Tersedia. Anda dapat mendiskusikan kebutuhan struktur halaman, desain khusus, maupun fitur tambahan pada sesi konsultasi. Fitur pembayaran online dan sistem kompleks akan dikenakan penawaran terpisah.',
  },
  {
    question: 'Bagaimana proses pemesanan?',
    answer:
      'Proses pemesanan dimulai dengan konsultasi via WhatsApp untuk memilih paket dan membahas kebutuhan website. Setelah perencanaan dan materi disepakati, kami mengerjakan desain dan pengembangan, lalu Anda melakukan review sebelum website diluncurkan.',
  },
];

// Simpan screenshot di public/ lalu daftarkan path relatifnya di images.
export const projects = [
  {
    number: "01",
    slug: "chatbot-klinik-ratna-dental-care",
    category: "AI / NLP",
    artTag: "AI",
    artSubTag: "NLP",
    title: "Chatbot Klinik Ratna Dental Care",
    description:
      "Pengembangan chatbot informasi klinik menggunakan Natural Language Processing dan IndoBERT, dengan layanan API untuk menghubungkan model ke website.",
    technologies: ["Python", "IndoBERT", "Flask", "NLP"],
    contribution: [
      "Pengolahan dataset dan intent chatbot",
      "Training dan evaluasi model",
      "Integrasi model melalui Flask API",
      "Pengujian fungsionalitas chatbot",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Pengunjung membutuhkan cara praktis untuk memperoleh informasi dasar klinik melalui percakapan di website.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya mengolah dataset intent, melatih dan mengevaluasi model IndoBERT, lalu menghubungkan model ke website melalui Flask API.",
      },
      {
        title: "Hasil",
        description:
          "Proyek ini menghasilkan chatbot informasi klinik berbasis NLP yang terintegrasi dengan website.",
      },
    ],
    link: "https://github.com/miftarzl/ratnadenrtalcare",
    linkLabel: "Lihat Source Code",
    status: "Demo online tidak tersedia karena domain kedaluwarsa.",
    images: [
      {
        src: "ProjectChatbot.png",
        alt: "Website Ratna Dental Care dengan panel chatbot klinik gigi",
        caption: "Website Ratna Dental Care dan chatbot klinik gigi.",
      },
    ],
  },
  {
    number: "02",
    slug: "website-reservasi-ratna-dental-care",
    category: "WEB DEVELOPMENT",
    artTag: "WEB",
    artSubTag: "APP",
    title: "Website Reservasi Klinik Ratna Dental Care",
    description:
      "Sistem reservasi klinik gigi berbasis web untuk membantu pendaftaran pasien, pemesanan jadwal pemeriksaan, dan pengelolaan reservasi.",
    technologies: ["PHP", "MySQL", "JavaScript", "UML"],
    contribution: [
      "Pengembangan fitur reservasi pasien",
      "Pengelolaan jadwal dan data reservasi",
      "Integrasi basis data",
      "Pengujian fungsionalitas sistem",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Proses reservasi perlu mencakup pemilihan dokter dan jadwal, sementara admin perlu mengelola data klinik.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya membangun alur akun pasien, pemesanan jadwal, riwayat reservasi, serta dashboard admin dengan PHP dan MySQL.",
      },
      {
        title: "Hasil",
        description:
          "Website menyediakan alur pasien dari pendaftaran hingga memantau status reservasi, disertai halaman admin untuk pengelolaan.",
      },
    ],
    link: "https://github.com/miftarzl/ratnadenrtalcare",
    linkLabel: "Lihat Source Code",
    status: "Demo online tidak tersedia karena domain kedaluwarsa.",
    images: [
      {
        src: "Screenshot 2026-10-26 133744.png",
        alt: "Beranda website Ratna Dental Care dengan tombol reservasi dan chatbot",
        caption: "Beranda website klinik.",
      },
      {
        src: "Screenshot 2026-10-26 134023.png",
        alt: "Daftar layanan perawatan gigi Ratna Dental Care",
        caption: "Daftar layanan klinik.",
      },
      {
        src: "Screenshot 2026-10-26 134040.png",
        alt: "Tiga tahap alur reservasi dan kunjungan ke klinik",
        caption: "Alur reservasi dan kunjungan.",
      },
      {
        src: "Screenshot 2026-10-26 140115.png",
        alt: "Form login pasien untuk membuat reservasi dan melihat riwayat kunjungan",
        caption: "Halaman login pasien.",
      },
      {
        src: "Screenshot 2026-10-26 140129.png",
        alt: "Form pendaftaran akun pasien baru",
        caption: "Halaman pendaftaran akun pasien.",
      },
      {
        src: "Screenshot 2026-10-26 140326.png",
        alt: "Dashboard pasien setelah berhasil login",
        caption: "Dashboard pasien setelah login.",
      },
      {
        src: "Screenshot 2026-10-26 140234.png",
        alt: "Form untuk memilih dokter, tanggal, dan waktu reservasi",
        caption: "Form pembuatan reservasi.",
      },
      {
        src: "Screenshot 2026-10-26 140248.png",
        alt: "Riwayat reservasi pasien dengan status kunjungan dan antrean",
        caption: "Riwayat dan status reservasi pasien.",
      },
      {
        src: "Screenshot 2026-10-26 140315.png",
        alt: "Halaman tentang Ratna Dental Care berisi visi dan misi klinik",
        caption: "Halaman tentang klinik.",
      },
      {
        src: "Screenshot 2026-10-26 140357.png",
        alt: "Dashboard admin untuk mengelola dokter, reservasi, dan pasien",
        caption: "Dashboard admin klinik.",
      },
    ],
  },
  {
    number: "03",
    slug: "reservasi-lapangan-bulu-tangkis",
    category: "SYSTEM ANALYSIS",
    artTag: "SYS",
    artSubTag: "UML",
    title: "Reservasi Lapangan Bulu Tangkis",
    description:
      "Perancangan sistem reservasi lapangan untuk membantu pelanggan melakukan pemesanan serta mendukung pengelolaan lapangan dan transaksi.",
    technologies: ["UML", "System Analysis", "Database Design"],
    contribution: [
      "Analisis kebutuhan pengguna",
      "Perancangan kebutuhan sistem",
      "Perancangan entitas User, Lapangan, dan Booking",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Alur pemesanan dan hubungan data pengguna, lapangan, serta booking perlu dirumuskan sebelum implementasi.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya menerjemahkan kebutuhan menjadi rancangan sistem dan data, dengan User, Lapangan, dan Booking sebagai entitas inti.",
      },
      {
        title: "Hasil",
        description:
          "Proyek menghasilkan rancangan kebutuhan dan struktur data awal sebagai acuan untuk membangun sistem reservasi.",
      },
    ],
    link: null,
    linkLabel: "",
    images: [],
  },
  {
    number: "04",
    slug: "analisis-kemiskinan-indonesia",
    category: "DATA ANALYSIS",
    artTag: "DATA",
    artSubTag: "VIZ",
    title: "Analisis Tingkat Kemiskinan di Indonesia",
    description:
      "Analisis data untuk melihat tingkat kemiskinan di Indonesia, membandingkan kondisi antarwilayah, dan mengidentifikasi daerah dengan tingkat kemiskinan tertinggi.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Visualization",
      "Google Looker Studio",
    ],
    contribution: [
      "Membersihkan dan mengolah data kemiskinan",
      "Menganalisis perbandingan tingkat kemiskinan antarwilayah",
      "Mengidentifikasi daerah dengan tingkat kemiskinan tertinggi",
      "Membuat dashboard visualisasi interaktif di Google Looker Studio",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Perbedaan tingkat kemiskinan antarwilayah perlu dibaca dan dibandingkan dari data yang terstruktur.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya membersihkan data, membandingkan kondisi antarwilayah, dan menyusun visualisasi interaktif di Google Looker Studio.",
      },
      {
        title: "Hasil",
        description:
          "Proyek menyajikan analisis perbandingan wilayah dan dashboard untuk menelusuri daerah dengan tingkat kemiskinan tertinggi.",
      },
    ],
    link: null,
    linkLabel: "",
    images: [
      {
        src: "dashboard-kemiskinan-indonesia.jpg",
        alt: "Dashboard Kemiskinan Indonesia untuk analisis 514 kabupaten/kota beserta KPI, perbandingan wilayah, kategori IPM, dan peringkat daerah tertinggi",
        caption: "Dashboard analisis kemiskinan 514 kabupaten/kota di Indonesia.",
      },
    ],
  },
  {
    number: "05",
    slug: "ai-business-operations-assistant",
    category: "AI / AUTOMATION",
    artTag: "AI",
    artSubTag: "AUTO",
    title: "AI Business Operations Assistant",
    description:
      "Asisten operasional bisnis berbasis AI untuk membantu mengelola tugas, memahami prioritas pekerjaan, dan mendukung alur kerja otomatis melalui integrasi Gemini API dan n8n.",
    technologies: [
      "Python",
      "FastAPI",
      "SQLite",
      "Gemini API",
      "n8n",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    contribution: [
      "Membangun REST API menggunakan FastAPI",
      "Mengelola data tugas menggunakan SQLite",
      "Mengintegrasikan Gemini API untuk fitur asisten AI",
      "Menyiapkan integrasi otomatisasi melalui webhook n8n",
      "Membuat antarmuka web menggunakan HTML, CSS, dan JavaScript",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Tugas operasional dan prioritas pekerjaan perlu dikelola dalam alur yang mudah dipahami, dengan dukungan AI dan otomatisasi.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya membangun REST API dengan FastAPI, menyimpan tugas di SQLite, mengintegrasikan Gemini API, dan menyiapkan webhook n8n.",
      },
      {
        title: "Hasil",
        description:
          "Prototipe ini menggabungkan pengelolaan tugas, bantuan AI, dan jalur integrasi otomatisasi dalam satu aplikasi.",
      },
    ],
    link: "https://github.com/MuhammadFadhil04/ai-business-operations-assistant",
    linkLabel: "Lihat Source Code",
    images: [
      {
        src: "Screenshot 2026-10-26 141959.png",
        alt: "Dashboard AI Business Assistant dengan ringkasan tugas dan ruang percakapan AI",
        caption: "Dashboard task management dan AI Assistant.",
      },
      {
        src: "Screenshot 2026-10-26 142028.png",
        alt: "Daftar tugas dengan pencarian, filter status, prioritas, dan kontrol tugas",
        caption: "Daftar dan pengelolaan tugas.",
      },
    ],
  },
  {
    number: "06",
    slug: "coffeelo-ecommerce-kopi",
    category: "WEB DEVELOPMENT",
    artTag: "WEB",
    artSubTag: "SHOP",
    title: "Coffeelo: E-Commerce & Admin Platform",
    description:
      "Aplikasi web e-commerce kopi spesialti full-stack yang menggabungkan storefront pelanggan interaktif dan dashboard operasional admin dengan autentikasi JWT, validasi Zod, serta database MySQL melalui Prisma ORM.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express.js",
      "Prisma",
      "MySQL",
    ],
    contribution: [
      "Membangun storefront pelanggan menggunakan React, TypeScript, Tailwind CSS, GSAP, dan Lenis",
      "Mengembangkan REST API dengan Express.js, validasi Zod, dan autentikasi JWT berbasis peran (RBAC)",
      "Merancang skema database MySQL dan manajemen stok transaksional menggunakan Prisma ORM",
      "Mengimplementasikan alur pemesanan Express Pickup & Courier Delivery, pembayaran QRIS/Tunai, serta riwayat status pesanan",
      "Menyediakan portal admin terpisah untuk analitik penjualan, manajemen katalog, dan pemrosesan pesanan",
    ],
    caseStudy: [
      {
        title: "Tantangan",
        description:
          "Kedai kopi spesialti membutuhkan pengalaman pemesanan online yang mulus bagi pelanggan sekaligus panel terintegrasi bagi admin untuk memantau pesanan, pembayaran, dan stok.",
      },
      {
        title: "Pendekatan",
        description:
          "Saya membangun antarmuka pelanggan dan admin dengan React, TypeScript, dan Zustand, serta backend Express.js dan Prisma ORM di atas MySQL dengan isolasi sesi JWT dan validasi Zod.",
      },
      {
        title: "Hasil",
        description:
          "Aplikasi mendukung katalog menu interaktif, kustomisasi varian, checkout Pickup/Delivery dengan pembayaran QRIS atau tunai, pelacakan status pesanan, serta portal admin operasional.",
      },
    ],
    link: "https://github.com/MuhammadFadhil04/coffeelo",
    linkLabel: "Lihat Source Code",
    status:
      "Galeri saat ini menampilkan antarmuka pelanggan; dokumentasi dashboard admin akan ditambahkan menyusul.",
    images: [
      {
        src: "coffeelo-hero.jpg",
        alt: "Halaman beranda storefront Coffeelo versi terbaru dengan hero Diseduh Dingin Disangrai Segar dan racikan utama Kopi Susu Dingin",
        caption: "Tampilan hero storefront pelanggan Coffeelo.",
      },
      {
        src: "coffeelo-philosophy.jpg",
        alt: "Bagian Filosofi dan Sumber Biji Kopi Coffeelo mengenai transparansi biji Ethiopia Yirgacheffe Grade 1",
        caption: "Bagian Filosofi & Sumber Biji Kopi dengan informasi keahlian sangrai.",
      },
      {
        src: "coffeelo-menu.jpg",
        alt: "Katalog Menu Kopi Kami lengkap dengan pencarian, filter kategori, Frappuccino Crunch, Latte Macchiato, dan Matcha Latte",
        caption: "Halaman menu kopi dengan pencarian dan filter kategori minuman.",
      },
      {
        src: "coffeelo-signature.jpg",
        alt: "Showcase Menu Andalan Coffeelo Ethiopia Yirgacheffe V60 lengkap dengan catatan rasa dan harga Rp 45.000",
        caption: "Showcase menu andalan, profil cita rasa, dan ketersediaan stok bar.",
      },
      {
        src: "coffeelo-reviews.png",
        alt: "Bagian ulasan tamu Apa Kata Pelanggan pada storefront Coffeelo dengan filter penilaian bintang",
        caption: "Bagian ulasan tamu dan filter penilaian pelanggan.",
      },
      {
        src: "coffeelo-footer.jpg",
        alt: "Bagian CTA pemesanan dan footer Coffeelo lengkap dengan navigasi layanan pelanggan dan alamat gerai utama",
        caption: "Bagian ajakan pemesanan dan footer kedai kopi.",
      },
    ],
  },
];

export const skillGroups = [
  {
    id: "web",
    title: "Web Development",
    subtitle: "Frontend, backend, dan integrasi database relasional.",
    featured: true,
    skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    id: "ai",
    title: "AI & Programming",
    subtitle: "Pemodelan NLP berbasis transformer dan REST API.",
    skills: ["Python", "NLP", "IndoBERT", "Flask API", "PyTorch"],
  },
  {
    id: "qa",
    title: "Web Quality Practices",
    subtitle: "Pengujian fungsional terstruktur sebelum rilis.",
    skills: [
      "Black Box Testing",
      "Functional Testing",
      "Test Case Design",
      "Browser Testing",
    ],
  },
  {
    id: "system",
    title: "System Analysis",
    subtitle: "Pemodelan proses bisnis, entitas, dan relasi data.",
    skills: [
      "UML Modeling",
      "System Analysis",
      "Database Design",
      "Requirements Analysis",
    ],
  },
  {
    id: "data",
    title: "Data Analysis",
    subtitle: "Pembersihan data, eksplorasi statistik, dan dashboard.",
    featured: true,
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Microsoft Excel",
      "Data Cleaning",
      "Data Visualization",
      "Google Looker Studio",
    ],
  },
];

export const projectFilters = [
  "Semua",
  "AI / NLP",
  "WEB DEVELOPMENT",
  "SYSTEM ANALYSIS",
  "DATA ANALYSIS",
  "AI / AUTOMATION",
];

export const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Tentang", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Proyek", href: "#projects", id: "projects" },
  { label: "Kontak", href: "#contact", id: "contact" },
];

export const profile = {
  email: "muhammadfadhil0408@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-fadhil-808bb5216/",
  github: "https://github.com/MuhammadFadhil04",
  location: "Bekasi, Indonesia",
  university: "Universitas Gunadarma",
  gpa: "3,74",
  gpaNumeric: 3.74,
};

/**
 * Resolves an image filename in public/ to its sharp optimized WebP variant under public/optimized/,
 * or null for JPEG screenshots that already ship cleanly without double-compression blur.
 */
export function toOptimizedWebp(fileName) {
  const lower = fileName.toLowerCase();
  if (lower !== "profile.jpg" && !lower.endsWith(".png")) {
    return null;
  }
  const dotIndex = fileName.lastIndexOf(".");
  const stem = dotIndex >= 0 ? fileName.slice(0, dotIndex) : fileName;
  return encodeURI(`optimized/${stem}.webp`);
}

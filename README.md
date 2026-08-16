# PDF Library - Digital Knowledge Base

**PDF Library** adalah platform perpustakaan digital berbasis web yang dirancang untuk menyimpan, mengelompokkan, mencari, dan membaca berbagai file PDF (seperti soal latihan, materi pembelajaran, modul, dan rangkuman) secara interaktif.

---

## 🚀 Fitur Utama

- **Dashboard Interaktif**: Menampilkan statistik total dokumen, jumlah kategori, jumlah mata pelajaran, total *views*, dan daftar PDF terbaru.
- **Pencarian Realtime**: Mencari dokumen berdasarkan judul, mata pelajaran, atau *tag* secara langsung.
- **Sistem Filter Multi-Kriteria**: Kombinasi filter berdasarkan Kelas (X, XI, XII), Kategori, Mata Pelajaran, dan Tahun.
- **PDF Viewer Built-in**: Modal viewer internal untuk membaca dokumen langsung di dalam aplikasi.
- **Admin Panel**: Form pengisian interaktif untuk menambahkan PDF baru yang tersimpan secara lokal via `localStorage`.
- **Dark Mode**: Dukungan mode gelap dan terang yang nyaman di mata.
- **Responsive Layout**: Desain adaptif untuk perangkat smartphone, tablet, dan desktop.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** – Struktur markup halaman.
- **Tailwind CSS (via CDN)** – Framework CSS untuk tata letak modern.
- **JavaScript Vanilla** – Logika data interaktif, filter, dan manajemen state `localStorage`.
- **Lucide Icons** – Ikon SVG minimalis.

---

## 📂 Struktur Proyek

```text
pdf-library/
├── index.html     # Halaman utama & komponen UI
├── js/
│   └── app.js     # Logika aplikasi & penyimpanan data
└── README.md      # Dokumentasi proyek

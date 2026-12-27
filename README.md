# 📊 Dashboard Analisis Penjualan Superstore

Dashboard visualisasi data berbasis web yang menyajikan informasi penjualan ritel
**Superstore** (periode 2014–2017) secara interaktif dan mudah dipahami.
Dibangun menggunakan **HTML, CSS, JavaScript**, dan library **[Chart.js](https://www.chartjs.org/)**.

---

## 🎯 Tujuan Dashboard

Membantu pengguna memahami performa penjualan toko ritel melalui visualisasi
yang informatif, mencakup perbandingan antar kategori, tren penjualan dari waktu
ke waktu, serta komposisi penjualan berdasarkan segmen pelanggan.

---

## 📁 Sumber & Deskripsi Dataset

- **Nama dataset:** Sample - Superstore
- **Sumber:** Dataset publik Superstore (umum dipakai untuk latihan analisis data, tersedia di Kaggle).
- **Deskripsi:** Berisi 9.994 transaksi penjualan ritel di Amerika Serikat selama
  2014–2017, dengan kolom seperti *Order Date, Region, State, Category, Sub-Category,
  Segment, Sales, Quantity, Discount,* dan *Profit*.
- Data mentah diolah/diagregasi terlebih dahulu, lalu disimpan pada file
  [`data.js`](data.js) agar dashboard tetap statis, cepat, dan mudah di-deploy.

---

## 📈 Penjelasan Visualisasi

| No | Visualisasi | Jenis Chart | Informasi yang Ditampilkan |
|----|-------------|-------------|-----------------------------|
| 1 | **Penjualan & Profit per Kategori** | Bar Chart | Membandingkan total penjualan dan profit antar 3 kategori produk (Furniture, Office Supplies, Technology). |
| 2 | **Komposisi Penjualan per Segmen** | Pie Chart | Menampilkan proporsi penjualan tiap segmen pelanggan (Consumer, Corporate, Home Office). |
| 3 | **Tren Penjualan Bulanan** | Line Chart | Menampilkan perubahan/tren total penjualan setiap bulan dari 2014 hingga 2017. |
| 4 | **Penjualan per Wilayah** | Bar Chart | Membandingkan penjualan antar 4 region (South, West, Central, East). |
| 5 | **Top 10 Sub-Kategori** | Bar Chart (horizontal) | Sub-kategori produk dengan penjualan tertinggi. |

Selain itu terdapat **kartu KPI** di bagian atas (Total Penjualan, Total Profit,
Jumlah Pesanan, Jumlah Pelanggan, Total Kuantitas).

Setiap chart dilengkapi judul, label sumbu, warna yang konsisten, dan tooltip
interaktif. Tata letak dibuat **responsif** sehingga rapi di desktop maupun smartphone.

---

## 🗂️ Struktur Proyek

```
.
├── index.html      # Struktur halaman dashboard
├── style.css       # Tata letak & styling responsif
├── script.js       # Inisialisasi chart (Chart.js)
├── data.js         # Data hasil agregasi dari dataset
├── vendor/
│   └── chart.umd.min.js   # Library Chart.js (lokal, tanpa CDN)
├── vercel.json     # Konfigurasi deploy Vercel
└── README.md
```

---

## 🚀 Menjalankan Secara Lokal

Cukup buka file `index.html` di browser, atau jalankan server statis sederhana:

```bash
# Python
python -m http.server 8000
# lalu buka http://localhost:8000
```

---

## 🌐 Deployment

- **Repository GitHub:** https://github.com/FatikNurimamah/Tugas-Visualisasi-Data
- **Link Aplikasi (Vercel):** _(isi dengan link deployment Vercel kamu)_

### Cara Deploy ke Vercel
1. Upload seluruh source code ke repository GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → **Import** repo GitHub tadi.
3. Framework Preset: **Other** (ini proyek statis, tidak perlu build command).
4. Klik **Deploy**. Vercel akan memberi URL publik yang bisa langsung diakses.

---

## 🛠️ Teknologi

- HTML5
- CSS3 (Flexbox & Grid, responsif)
- JavaScript (ES6)
- Chart.js v4

# Dashboard Analisis Penjualan Superstore

## Judul dan Tujuan Dashboard

Dashboard Analisis Penjualan Superstore adalah aplikasi visualisasi data berbasis
web yang dikembangkan untuk menyajikan informasi penjualan ritel secara ringkas,
informatif, dan mudah dipahami. Aplikasi ini dibangun menggunakan HTML, CSS, dan
JavaScript dengan dukungan library [Chart.js](https://www.chartjs.org/) untuk
menghasilkan visualisasi yang interaktif.

Tujuan dari dashboard ini adalah membantu pengguna memahami pola dan performa
penjualan sebuah toko ritel, mencakup perbandingan nilai antar kategori produk,
tren penjualan dari waktu ke waktu, serta komposisi penjualan berdasarkan segmen
pelanggan. Dengan menyajikan data dalam bentuk visual, informasi yang semula
berupa ribuan baris transaksi dapat diinterpretasikan dengan lebih cepat dan
akurat untuk mendukung pengambilan keputusan.

## Sumber dan Deskripsi Dataset

- **Nama dataset:** Superstore Dataset (Sample - Superstore)
- **Sumber:** Kaggle — [Superstore Dataset (Final)](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final),
  diunggah oleh pengguna *vivek468*.
- **Deskripsi:** Dataset berisi 9.994 catatan transaksi penjualan ritel di
  Amerika Serikat selama periode 2014–2017. Setiap baris merepresentasikan satu
  item produk dalam suatu pesanan, dengan atribut utama antara lain *Order Date*,
  *Region*, *State*, *Category*, *Sub-Category*, *Segment*, *Sales*, *Quantity*,
  *Discount*, dan *Profit*.

Dataset asli disertakan di dalam repositori pada berkas
`data/Sample - Superstore.csv`. Data mentah tersebut terlebih dahulu diproses dan
diagregasi (dihitung total penjualan, profit, serta pengelompokan berdasarkan
kategori, segmen, wilayah, dan periode waktu), kemudian hasilnya disimpan pada
berkas `data/data.js`. Dashboard membaca data dari `data/data.js` agar tetap
bersifat statis, ringan, dan dapat di-deploy tanpa memerlukan basis data atau
proses di sisi server.

## Penjelasan Visualisasi

Dashboard menampilkan lima visualisasi utama yang saling melengkapi, disertai
ringkasan metrik pada bagian atas halaman (total penjualan, total profit, jumlah
pesanan, jumlah pelanggan, dan total kuantitas).

### Penjualan dan Profit per Kategori
Membandingkan total penjualan dan laba pada tiga kategori produk (Furniture, Office Supplies, dan Technology).

### Komposisi Penjualan per Segmen
Menampilkan proporsi penjualan dari setiap segmen pelanggan (Consumer, Corporate, dan Home Office).

### Tren Penjualan Bulanan
Menggambarkan perubahan penjualan dari bulan ke bulan sepanjang periode 2014–2017.

### Penjualan per Wilayah
Membandingkan nilai penjualan antar empat wilayah (South, West, Central, dan East).

### Sepuluh Sub-Kategori Teratas
Menampilkan sepuluh sub-kategori produk dengan nilai penjualan tertinggi.

### Insight Utama
Berikut temuan utama yang diperoleh dari hasil pengolahan dataset, yang juga
ditampilkan pada bagian bawah dashboard:

- Kategori **Technology** mencatat penjualan tertinggi, yaitu $836.154 (36,4% dari total penjualan).
- Kategori **Furniture** memiliki margin laba terendah, hanya 2,5%, meskipun nilai penjualannya besar.
- Segmen **Consumer** menjadi penyumbang penjualan terbesar, mencakup 50,6% dari keseluruhan.
- Wilayah **West** merupakan wilayah dengan penjualan tertinggi.
- Sub-kategori **Phones** menjadi produk dengan penjualan tertinggi.
- Secara keseluruhan, margin laba toko sebesar 12,5% dari total penjualan.
- Penjualan tertinggi tercatat pada **November 2017**, dengan tren yang cenderung meningkat menjelang akhir tahun.

Setiap visualisasi dilengkapi dengan judul, label sumbu, legenda, serta tooltip
interaktif yang menampilkan nilai detail ketika kursor diarahkan ke elemen chart.
Pemilihan warna dibuat konsisten agar informasi mudah dibaca, dan tata letak
dirancang responsif sehingga dapat ditampilkan dengan baik pada perangkat desktop
maupun telepon seluler.

## Teknologi yang Digunakan

- HTML5
- CSS3 (Flexbox dan Grid untuk tata letak responsif)
- JavaScript (ES6)
- Chart.js versi 4

## Struktur Proyek

```
.
├── index.html             Struktur halaman dashboard
├── style.css              Tata letak dan gaya tampilan yang responsif
├── script.js              Inisialisasi dan konfigurasi chart (Chart.js)
├── data/
│   ├── data.js            Data hasil agregasi yang dibaca oleh dashboard
│   └── Sample - Superstore.csv   Dataset asli sebagai sumber data
├── vendor/
│   └── chart.umd.min.js   Library Chart.js (disimpan lokal, tanpa CDN)
├── vercel.json            Konfigurasi deployment pada Vercel
└── README.md
```

## Cara Menjalankan Secara Lokal

Dashboard dapat dibuka langsung melalui berkas `index.html` pada peramban, atau
dijalankan menggunakan server statis sederhana:

```bash
python -m http.server 8000
```

Kemudian akses alamat `http://localhost:8000` melalui peramban.

## Deployment

- **Repository GitHub:** https://github.com/FatikNurimamah/Tugas-Visualisasi-Data
- **Link Aplikasi (Vercel):** _(isi dengan tautan hasil deployment pada Vercel)_

Aplikasi di-deploy menggunakan platform Vercel sehingga dapat diakses melalui URL
publik tanpa perlu menjalankannya secara lokal. Pengujian telah dilakukan pada
peramban desktop maupun telepon seluler untuk memastikan tampilan tetap rapi dan
berfungsi dengan baik.

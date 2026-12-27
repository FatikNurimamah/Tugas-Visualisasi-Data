// ============================================================
// Dashboard Superstore - Chart.js
// ============================================================

// Format angka ke Rupiah/USD ringkas
const fmtUSD = (v) =>
  "$" + v.toLocaleString("en-US", { maximumFractionDigits: 0 });
const fmtNum = (v) => v.toLocaleString("id-ID");

// Palet warna pastel (PASTEL #1)
const COLORS = {
  purple: "#cdb4db",
  purpleBorder: "#b79ccb",
  pinkLight: "#ffc8dd",
  pink: "#ffafcc",
  pinkBorder: "#ff93b9",
  blueLight: "#bde0fe",
  blue: "#a2d2ff",
  blueBorder: "#7fbcf5",
};
const PIE_COLORS = [COLORS.pink, COLORS.purple, COLORS.blue, COLORS.pinkLight, COLORS.blueLight];

// Default global Chart.js
Chart.defaults.font.family = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
Chart.defaults.color = "#6f6a7a";

// ---------- KPI ----------
document.getElementById("kpi-sales").textContent = fmtUSD(DATA.kpi.sales);
document.getElementById("kpi-profit").textContent = fmtUSD(DATA.kpi.profit);
document.getElementById("kpi-orders").textContent = fmtNum(DATA.kpi.orders);
document.getElementById("kpi-customers").textContent = fmtNum(DATA.kpi.customers);
document.getElementById("kpi-qty").textContent = fmtNum(DATA.kpi.quantity);

const currencyTooltip = {
  callbacks: {
    label: (ctx) => `${ctx.dataset.label || ctx.label}: ${fmtUSD(ctx.parsed.y ?? ctx.parsed)}`,
  },
};

// ---------- 1. BAR: Penjualan & Profit per Kategori ----------
new Chart(document.getElementById("barCategory"), {
  type: "bar",
  data: {
    labels: DATA.category.labels,
    datasets: [
      { label: "Penjualan", data: DATA.category.sales, backgroundColor: COLORS.pink, borderColor: COLORS.pinkBorder, borderWidth: 1, borderRadius: 6 },
      { label: "Profit", data: DATA.category.profit, backgroundColor: COLORS.purple, borderColor: COLORS.purpleBorder, borderWidth: 1, borderRadius: 6 },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${fmtUSD(c.parsed.y)}` } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => "$" + v / 1000 + "k" }, title: { display: true, text: "Nilai (USD)" } },
      x: { title: { display: true, text: "Kategori Produk" } },
    },
  },
});

// ---------- 2. PIE: Komposisi Penjualan per Segmen ----------
new Chart(document.getElementById("pieSegment"), {
  type: "pie",
  data: {
    labels: DATA.segment.labels,
    datasets: [{ data: DATA.segment.sales, backgroundColor: PIE_COLORS, borderColor: "#fff", borderWidth: 2 }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        callbacks: {
          label: (c) => {
            const total = c.dataset.data.reduce((a, b) => a + b, 0);
            const pct = ((c.parsed / total) * 100).toFixed(1);
            return `${c.label}: ${fmtUSD(c.parsed)} (${pct}%)`;
          },
        },
      },
    },
  },
});

// ---------- 3. LINE: Tren Penjualan Bulanan ----------
new Chart(document.getElementById("lineMonthly"), {
  type: "line",
  data: {
    labels: DATA.monthly.labels,
    datasets: [
      {
        label: "Penjualan Bulanan",
        data: DATA.monthly.sales,
        borderColor: COLORS.blue,
        backgroundColor: "rgba(189,224,254,0.4)",
        fill: true,
        tension: 0.3,
        pointRadius: 2,
        pointHoverRadius: 5,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => fmtUSD(c.parsed.y) } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => "$" + v / 1000 + "k" }, title: { display: true, text: "Penjualan (USD)" } },
      x: { title: { display: true, text: "Bulan" }, ticks: { maxTicksLimit: 12 } },
    },
  },
});

// ---------- 4. BAR: Penjualan per Wilayah ----------
new Chart(document.getElementById("barRegion"), {
  type: "bar",
  data: {
    labels: DATA.region.labels,
    datasets: [{ label: "Penjualan", data: DATA.region.sales, backgroundColor: COLORS.blue, borderColor: COLORS.blueBorder, borderWidth: 1, borderRadius: 6 }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => fmtUSD(c.parsed.y) } } },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => "$" + v / 1000 + "k" }, title: { display: true, text: "Penjualan (USD)" } },
      x: { title: { display: true, text: "Wilayah" } },
    },
  },
});

// ---------- 5. BAR (horizontal): Top 10 Sub-Kategori ----------
new Chart(document.getElementById("barSub"), {
  type: "bar",
  data: {
    labels: DATA.subcategory.labels,
    datasets: [{ label: "Penjualan", data: DATA.subcategory.sales, backgroundColor: COLORS.pink, borderColor: COLORS.pinkBorder, borderWidth: 1, borderRadius: 6 }],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => fmtUSD(c.parsed.x) } } },
    scales: {
      x: { beginAtZero: true, ticks: { callback: (v) => "$" + v / 1000 + "k" }, title: { display: true, text: "Penjualan (USD)" } },
    },
  },
});

// ---------- Key Insights (dihasilkan otomatis dari DATA) ----------
(function renderInsights() {
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const argmax = (a) => a.reduce((b, v, i) => (v > a[b] ? i : b), 0);
  const argmin = (a) => a.reduce((b, v, i) => (v < a[b] ? i : b), 0);
  const pct = (part, whole) => ((part / whole) * 100).toFixed(1);

  const cat = DATA.category,
    seg = DATA.segment,
    reg = DATA.region,
    sub = DATA.subcategory,
    mon = DATA.monthly;

  const totalCatSales = sum(cat.sales);
  const totalSegSales = sum(seg.sales);

  const ci = argmax(cat.sales); // kategori penjualan tertinggi
  const margins = cat.sales.map((s, i) => (cat.profit[i] / s) * 100);
  const lmi = argmin(margins); // kategori margin laba terendah
  const si = argmax(seg.sales); // segmen dominan
  const ri = argmax(reg.sales); // wilayah tertinggi
  const mi = argmax(mon.sales); // bulan dengan penjualan puncak
  const overallMargin = pct(DATA.kpi.profit, DATA.kpi.sales);

  const NAMA_BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const [thn, bln] = mon.labels[mi].split("-");
  const puncak = `${NAMA_BULAN[parseInt(bln, 10) - 1]} ${thn}`;

  const insights = [
    `Kategori <strong>${cat.labels[ci]}</strong> mencatat penjualan tertinggi, yaitu ${fmtUSD(cat.sales[ci])} (${pct(cat.sales[ci], totalCatSales)}% dari total penjualan).`,
    `Kategori <strong>${cat.labels[lmi]}</strong> memiliki margin laba terendah, hanya ${margins[lmi].toFixed(1)}%, meskipun nilai penjualannya besar.`,
    `Segmen <strong>${seg.labels[si]}</strong> menjadi penyumbang penjualan terbesar, mencakup ${pct(seg.sales[si], totalSegSales)}% dari keseluruhan.`,
    `Wilayah <strong>${reg.labels[ri]}</strong> merupakan wilayah dengan penjualan tertinggi.`,
    `Sub-kategori <strong>${sub.labels[0]}</strong> menjadi produk dengan penjualan tertinggi.`,
    `Secara keseluruhan, margin laba toko sebesar <strong>${overallMargin}%</strong> dari total penjualan.`,
    `Penjualan tertinggi tercatat pada <strong>${puncak}</strong>, dengan tren yang cenderung meningkat menjelang akhir tahun.`,
  ];

  const ul = document.getElementById("insightsList");
  if (ul) ul.innerHTML = insights.map((t) => `<li>${t}</li>`).join("");
})();

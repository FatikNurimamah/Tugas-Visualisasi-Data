// ============================================================
// Dashboard Superstore - Chart.js
// ============================================================

// Format angka ke Rupiah/USD ringkas
const fmtUSD = (v) =>
  "$" + v.toLocaleString("en-US", { maximumFractionDigits: 0 });
const fmtNum = (v) => v.toLocaleString("id-ID");

// Palet warna pastel: pink, ungu, biru
const COLORS = {
  pink: "#f7a8cd",
  pinkBorder: "#ef88b8",
  purple: "#c4abf0",
  purpleBorder: "#a98be0",
  blue: "#a3c4f3",
  blueBorder: "#7fa9ec",
  mint: "#aee5d8",
  peach: "#fac7a8",
};
const PIE_COLORS = [COLORS.pink, COLORS.purple, COLORS.blue, COLORS.mint, COLORS.peach];

// Default global Chart.js
Chart.defaults.font.family = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
Chart.defaults.color = "#7a6e8c";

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
        borderColor: COLORS.blueBorder,
        backgroundColor: "rgba(163,196,243,0.25)",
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
    datasets: [{ label: "Penjualan", data: DATA.region.sales, backgroundColor: COLORS.purple, borderColor: COLORS.purpleBorder, borderWidth: 1, borderRadius: 6 }],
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

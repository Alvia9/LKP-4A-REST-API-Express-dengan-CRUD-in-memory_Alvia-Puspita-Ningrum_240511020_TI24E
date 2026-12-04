const store = require("../data/store");
const { validateItem } = require("../middleware/validate");

const gagal = (res, status, pesan, detail) =>
  res.status(status).json({ sukses: false, pesan, ...(detail && { detail }) });

// GET /api/items?kategori=&q=&minHarga=&maxHarga=&sort=&page=&limit=
exports.list = (req, res) => {
  const { kategori, q, minHarga, maxHarga, sort } = req.query;
  let hasil = store.getAll();

  if (kategori) {
    hasil = hasil.filter((i) => i.kategori === String(kategori).toLowerCase());
  }
  if (q) {
    hasil = hasil.filter((i) => i.nama.toLowerCase().includes(String(q).toLowerCase()));
  }
  if (minHarga !== undefined) {
    if (Number.isNaN(Number(minHarga))) return gagal(res, 400, "minHarga harus angka");
    hasil = hasil.filter((i) => i.harga >= Number(minHarga));
  }
  if (maxHarga !== undefined) {
    if (Number.isNaN(Number(maxHarga))) return gagal(res, 400, "maxHarga harus angka");
    hasil = hasil.filter((i) => i.harga <= Number(maxHarga));
  }

  // sort: nama | harga | stok ; awalan "-" = menurun (contoh: -harga)
  if (sort) {
    const desc = sort.startsWith("-");
    const field = desc ? sort.slice(1) : sort;
    if (!["nama", "harga", "stok"].includes(field)) {
      return gagal(res, 400, "sort hanya boleh: nama, harga, stok (awali '-' untuk menurun)");
    }
    hasil.sort((a, b) => {
      const cmp = typeof a[field] === "string" ? a[field].localeCompare(b[field]) : a[field] - b[field];
      return desc ? -cmp : cmp;
    });
  }

  // Pagination
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
  const total = hasil.length;
  const data = hasil.slice((page - 1) * limit, page * limit);

  res.json({
    sukses: true,
    meta: { total, page, limit, totalHalaman: Math.ceil(total / limit) || 1 },
    data,
  });
};

// GET /api/items/stats
exports.stats = (req, res) => {
  const semua = store.getAll();
  const perKategori = {};
  let nilaiInventaris = 0;
  let totalHarga = 0;

  for (const i of semua) {
    perKategori[i.kategori] = (perKategori[i.kategori] || 0) + 1;
    nilaiInventaris += i.harga * i.stok;
    totalHarga += i.harga;
  }

  res.json({
    sukses: true,
    data: {
      totalJenisBarang: semua.length,
      totalStok: semua.reduce((n, i) => n + i.stok, 0),
      nilaiInventaris,
      rataRataHarga: semua.length ? Math.round(totalHarga / semua.length) : 0,
      stokMenipis: semua.filter((i) => i.stok < 5).map((i) => i.nama),
      perKategori,
    },
  });
};

// GET /api/items/:id
exports.getOne = (req, res) => {
  const item = store.getById(req.itemId);
  if (!item) return gagal(res, 404, "Item tidak ditemukan");
  res.json({ sukses: true, data: item });
};

// POST /api/items
exports.create = (req, res) => {
  const errors = validateItem(req.body);
  if (errors.length) return gagal(res, 400, "Validasi gagal", errors);

  const baru = store.create(req.body);
  res.status(201).json({ sukses: true, data: baru });
};

// PUT /api/items/:id
exports.update = (req, res) => {
  const item = store.getById(req.itemId);
  if (!item) return gagal(res, 404, "Item tidak ditemukan");

  const errors = validateItem(req.body, true);
  if (errors.length) return gagal(res, 400, "Validasi gagal", errors);

  res.json({ sukses: true, data: store.update(item, req.body) });
};

// DELETE /api/items/:id
exports.remove = (req, res) => {
  if (!store.getById(req.itemId)) return gagal(res, 404, "Item tidak ditemukan");
  store.remove(req.itemId);
  res.json({ sukses: true, pesan: "Item berhasil dihapus" });
};

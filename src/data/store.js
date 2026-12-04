// "Database" sederhana: array di memori. Data hilang saat server restart.
const sekarang = () => new Date().toISOString();

let items = [
  { id: 1, nama: "Laptop", harga: 8000000, kategori: "elektronik", stok: 5, createdAt: sekarang(), updatedAt: sekarang() },
  { id: 2, nama: "Mouse", harga: 150000, kategori: "elektronik", stok: 40, createdAt: sekarang(), updatedAt: sekarang() },
  { id: 3, nama: "Meja Kerja", harga: 1200000, kategori: "furnitur", stok: 8, createdAt: sekarang(), updatedAt: sekarang() },
  { id: 4, nama: "Kursi Ergonomis", harga: 2500000, kategori: "furnitur", stok: 3, createdAt: sekarang(), updatedAt: sekarang() },
  { id: 5, nama: "Buku Tulis", harga: 12000, kategori: "alat tulis", stok: 200, createdAt: sekarang(), updatedAt: sekarang() },
];
let nextId = 6;

const getAll = () => [...items]; // salinan, agar array asli tidak terubah dari luar
const getById = (id) => items.find((i) => i.id === id);

const create = ({ nama, harga, kategori, stok }) => {
  const baru = {
    id: nextId++,
    nama: nama.trim(),
    harga: Number(harga),
    kategori: kategori.trim().toLowerCase(),
    stok: stok === undefined ? 0 : Number(stok),
    createdAt: sekarang(),
    updatedAt: sekarang(),
  };
  items.push(baru);
  return baru;
};

const update = (item, data) => {
  if (data.nama !== undefined) item.nama = String(data.nama).trim();
  if (data.harga !== undefined) item.harga = Number(data.harga);
  if (data.kategori !== undefined) item.kategori = String(data.kategori).trim().toLowerCase();
  if (data.stok !== undefined) item.stok = Number(data.stok);
  item.updatedAt = sekarang();
  return item;
};

const remove = (id) => {
  items = items.filter((i) => i.id !== id);
};

module.exports = { getAll, getById, create, update, remove };

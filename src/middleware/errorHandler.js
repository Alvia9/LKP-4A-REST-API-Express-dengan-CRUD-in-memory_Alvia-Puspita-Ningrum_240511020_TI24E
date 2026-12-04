// Dipakai jika tidak ada route yang cocok
const notFound = (req, res) => {
  res.status(404).json({ sukses: false, pesan: `Route ${req.method} ${req.originalUrl} tidak ditemukan` });
};

// Error handler: 4 parameter (err, req, res, next) -> Express mengenalinya sebagai penangan error
const errorHandler = (err, req, res, next) => {
  // JSON di body rusak (misal koma berlebih)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  console.error(err);
  res.status(500).json({ sukses: false, pesan: "Terjadi kesalahan pada server" });
};

module.exports = { notFound, errorHandler };

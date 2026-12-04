// Validasi body. partial=true -> untuk PUT (hanya field yang dikirim yang dicek)
function validateItem(body, partial = false) {
  const errors = [];
  const { nama, harga, kategori, stok } = body || {};

  if (!partial || nama !== undefined) {
    if (typeof nama !== "string" || nama.trim().length < 2) {
      errors.push("nama wajib berupa teks minimal 2 karakter");
    }
  }
  if (!partial || harga !== undefined) {
    if (harga === undefined || harga === "" || Number.isNaN(Number(harga)) || Number(harga) < 0) {
      errors.push("harga wajib berupa angka >= 0");
    }
  }
  if (!partial || kategori !== undefined) {
    if (typeof kategori !== "string" || kategori.trim() === "") {
      errors.push("kategori wajib berupa teks");
    }
  }
  if (stok !== undefined) {
    if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
      errors.push("stok harus bilangan bulat >= 0");
    }
  }
  return errors;
}

// Dipakai di router.param("id"): validasi & ubah :id jadi angka sekali untuk semua route
function validateId(req, res, next, value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ sukses: false, pesan: "ID harus bilangan bulat positif" });
  }
  req.itemId = id;
  next();
}

module.exports = { validateItem, validateId };

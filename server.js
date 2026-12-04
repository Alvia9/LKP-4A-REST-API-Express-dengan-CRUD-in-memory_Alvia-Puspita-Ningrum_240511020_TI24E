const express = require("express");
const itemsRouter = require("./src/routes/items");
const logger = require("./src/middleware/logger");
const { notFound, errorHandler } = require("./src/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middleware global (urutan PENTING: dijalankan dari atas ke bawah) =====
app.use(express.json());   // parsing body JSON -> req.body
app.use(logger);           // catat setiap request

// ===== Routes =====
app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "API Inventaris Barang berjalan",
    endpoint: "/api/items",
  });
});

app.use("/api/items", itemsRouter);

// ===== Penanganan error (HARUS paling akhir) =====
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

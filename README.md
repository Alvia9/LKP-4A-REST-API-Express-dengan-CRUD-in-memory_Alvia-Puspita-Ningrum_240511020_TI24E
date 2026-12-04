# LKP 4A — REST API Inventaris Barang (Express.js)

API CRUD dengan data in-memory, validasi, filter, sorting, pagination, dan statistik.

## Menjalankan
```bash
npm install
npm run dev     # mode development (nodemon)
npm start       # mode biasa
```
Server: `http://localhost:3000`

## Struktur
```
server.js                      # entry point, middleware global
src/routes/items.js            # definisi URL -> controller
src/controllers/itemsController.js  # logika tiap endpoint
src/middleware/                # logger, validate, errorHandler
src/data/store.js              # data in-memory
```

## Model Item
| Field | Tipe | Keterangan |
|---|---|---|
| id | number | otomatis |
| nama | string | wajib, min 2 karakter |
| harga | number | wajib, >= 0 |
| kategori | string | wajib |
| stok | integer | opsional (default 0), >= 0 |
| createdAt, updatedAt | ISO date | otomatis |

## Endpoint
| Method | URL | Deskripsi | Status |
|---|---|---|---|
| GET | `/api/items` | Semua item (mendukung query) | 200, 400 |
| GET | `/api/items/:id` | Satu item | 200, 400, 404 |
| GET | `/api/items/stats` | Ringkasan inventaris | 200 |
| POST | `/api/items` | Tambah item | 201, 400 |
| PUT | `/api/items/:id` | Ubah item (field yang dikirim saja) | 200, 400, 404 |
| DELETE | `/api/items/:id` | Hapus item | 200, 400, 404 |

### Query parameter `GET /api/items`
| Param | Contoh | Fungsi |
|---|---|---|
| kategori | `?kategori=elektronik` | Filter kategori |
| q | `?q=lap` | Cari nama |
| minHarga / maxHarga | `?minHarga=100000&maxHarga=5000000` | Rentang harga |
| sort | `?sort=-harga` | Urut (`nama`, `harga`, `stok`; `-` = menurun) |
| page / limit | `?page=2&limit=5` | Pagination (limit maks 100) |

### Contoh POST
Request:
```json
{ "nama": "Keyboard", "harga": 300000, "kategori": "elektronik", "stok": 15 }
```
Response `201`:
```json
{ "sukses": true, "data": { "id": 6, "nama": "Keyboard", "harga": 300000, "kategori": "elektronik", "stok": 15, "createdAt": "...", "updatedAt": "..." } }
```

### Contoh error `400`
```json
{ "sukses": false, "pesan": "Validasi gagal", "detail": ["nama wajib berupa teks minimal 2 karakter", "harga wajib berupa angka >= 0"] }
```

## Pengujian
Lihat `requests.http` (REST Client VS Code) atau impor ke Postman. Letakkan screenshot di folder `screenshots/`.

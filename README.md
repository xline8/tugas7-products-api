# Tugas 7 — API Products dengan NestJS

Praktikum Pemrograman Web (Semester 4) — Universitas AMIKOM Yogyakarta.

REST API sederhana untuk mengelola data produk (CRUD) menggunakan **NestJS**, lengkap dengan fitur filter tambahan berdasarkan kategori dan ketersediaan stok.

## Struktur Data Product

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
  createdAt: Date;
}
```

## Endpoint

| Method | Endpoint                       | Deskripsi                                    |
|--------|---------------------------------|-----------------------------------------------|
| GET    | `/products`                     | Mendapatkan semua produk                       |
| GET    | `/products/:id`                 | Mendapatkan produk berdasarkan ID              |
| POST   | `/products`                     | Menambah produk baru (id auto-increment)       |
| PUT    | `/products/:id`                 | Update produk (partial update)                 |
| DELETE | `/products/:id`                 | Menghapus produk                                |
| GET    | `/products/available`           | Filter produk dengan stok > 0 dan tersedia      |
| GET    | `/products/category/:category`  | Filter produk berdasarkan kategori              |

## Struktur Folder

```
tugas7-products/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.controller.spec.ts
│   ├── app.service.ts
│   └── products/
│       ├── product.interface.ts
│       ├── products.module.ts
│       ├── products.controller.ts
│       ├── products.service.ts
│       └── dto/
│           ├── create-product.dto.ts
│           └── update-product.dto.ts
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── nest-cli.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── tsconfig.build.json
```

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan server (development mode)
npm run start:dev
```

Server berjalan di `http://localhost:3000`.

## Contoh Request

**POST /products**
```json
{
  "name": "Webcam",
  "price": 350000,
  "category": "Aksesoris",
  "stock": 20,
  "isAvailable": true
}
```

**PUT /products/1** (partial update — hanya field yang dikirim yang berubah)
```json
{
  "price": 9500000,
  "stock": 8
}
```

## Tools yang Digunakan

- [NestJS](https://nestjs.com/) — Framework backend
- [TypeScript](https://www.typescriptlang.org/)
- [Postman](https://www.postman.com/) — Testing API


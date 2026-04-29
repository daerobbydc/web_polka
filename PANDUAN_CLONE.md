# 📖 Panduan Clone & Setup Project (WebQ)

Selamat datang di repositori **Websiteq - Portal Kampus Politeknik Krakatau**. Panduan ini dirancang untuk membantu Anda melakukan setup lingkungan pengembangan (development environment) secara lokal dengan cepat dan benar.

---

## 🛠️ Persyaratan Sistem (Prerequisites)

Sebelum melakukan instalasi, pastikan perangkat Anda telah memenuhi spesifikasi berikut:

| Komponen | Minimal Versi | Tautan Unduhan |
| :--- | :--- | :--- |
| **PHP** | 8.2+ | [php.net](https://www.php.net/downloads) |
| **Composer** | 2.x | [getcomposer.org](https://getcomposer.org/download/) |
| **Node.js** | 18.x (LTS) | [nodejs.org](https://nodejs.org/) |
| **MySQL/MariaDB** | 8.0+ / 10.4+ | [mariadb.org](https://mariadb.org/download/) |
| **Git** | Terbaru | [git-scm.com](https://git-scm.com/downloads) |

---

## 🚀 Langkah-langkah Instalasi

Ikuti instruksi di bawah ini secara bertahap:

### 1. Clone Repository
Buka terminal (Git Bash, CMD, atau PowerShell) di folder `htdocs` (jika menggunakan XAMPP) atau folder kerja Anda.

**Catatan Keamanan:** Karena GitHub sudah tidak mengizinkan login menggunakan password di terminal, Anda harus menggunakan **Personal Access Token (PAT)**.

Gunakan format perintah berikut untuk clone:
```bash
# Ganti <TOKEN> dengan token GitHub Anda
git clone https://<TOKEN>@github.com/Daerobby96/WebQ.git
cd WebQ
```

> [!TIP]
> **Cara Mendapatkan Token:**
> 1. Masuk ke GitHub -> **Settings** -> **Developer Settings**.
> 2. Pilih **Personal Access Tokens** -> **Tokens (classic)**.
> 3. Klik **Generate new token (classic)**.
> 4. Centang setidaknya akses `repo`, lalu generate dan simpan token tersebut.

### 2. Install Dependencies
Kita perlu menginstal package untuk Backend (PHP) dan Frontend (JavaScript).

**Backend (Composer):**
```bash
composer install
```

**Frontend (NPM):**
```bash
npm install
```

### 3. Konfigurasi Environment (`.env`)
Salin file template konfigurasi environment:
```bash
cp .env.example .env
```
*Catatan: Jika Anda di Windows CMD, gunakan `copy .env.example .env`.*

**PENTING:** Buka file `.env` dan sesuaikan bagian database berikut:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=websiteq  # Sesuaikan dengan nama database yang Anda buat di phpMyAdmin
DB_USERNAME=root      # Username database Anda
DB_PASSWORD=          # Password database Anda (kosongkan jika tidak ada)
```

### 4. Generate Security Key
Jalankan perintah ini untuk membuat kunci enkripsi aplikasi:
```bash
php artisan key:generate
```

### 5. Setup Database
Pastikan MySQL Anda sudah menyala, lalu buat database baru dengan nama yang sama seperti di file `.env` (contoh: `websiteq`). Setelah itu, jalankan migrasi untuk membuat tabel dan mengisi data awal:
```bash
php artisan migrate --seed
```

### 6. Link Storage
Agar file aset (seperti gambar berita atau profil) dapat diakses, jalankan:
```bash
php artisan storage:link
```

### 7. Kompilasi Aset Frontend
Gunakan Vite untuk memproses file CSS dan JS:
```bash
# Jalankan ini selama proses pengembangan (Auto-refresh)
npm run dev

# ATAU jalankan ini untuk hasil produksi (Optimasi file)
npm run build
```

---

## 🖥️ Menjalankan Aplikasi

Setelah semua langkah di atas selesai, Anda dapat menjalankan server lokal Laravel:

```bash
php artisan serve
```

Akses aplikasi melalui browser di alamat:
👉 [**http://127.0.0.1:8000**](http://127.0.0.1:8000)

---

## 🛠️ Troubleshooting (Masalah Umum)

| Masalah | Solusi |
| :--- | :--- |
| **Target class [App\Http\Controllers\...] does not exist** | Jalankan `composer dump-autoload` |
| **SQLSTATE[HY000] [1049] Unknown database** | Pastikan Anda sudah membuat database di phpMyAdmin sesuai nama di `.env` |
| **Vite manifest not found** | Jalankan `npm run build` terlebih dahulu |
| **Permission Denied (storage/logs)** | Jalankan `chmod -R 775 storage bootstrap/cache` (khusus Linux/macOS) |

---

## 💡 Tips Pengembangan

*   **Update Terbaru:** Jika ada pembaruan dari tim, jalankan perintah ini secara berurutan:
    `git pull origin main` -> `composer install` -> `npm install` -> `php artisan migrate`.
*   **Akses Admin:** Silakan cek file `DatabaseSeeder.php` atau tabel `users` untuk mengetahui kredensial login admin default.

---
Dibuat dengan ❤️ untuk **Politeknik Krakatau**

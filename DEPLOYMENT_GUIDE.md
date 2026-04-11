# Panduan Deployment Websiteq ke Hosting

Dokumen ini berisi langkah-langkah untuk melakukan deployment aplikasi **Websiteq** (Laravel 12) ke environment hosting (cPanel, VPS, atau Shared Hosting).

## 📋 Persyaratan Server
- **PHP**: ^8.2
- **Ekstensi PHP**: BCMath, Ctype, Fileinfo, JSON, Mbstring, OpenSSL, PDO, Tokenizer, XML, Zip
- **Database**: MySQL 8.0+ atau MariaDB 10.4+
- **Manajemen Antrean**: Support untuk menjalankan background process (Supervisor direkomendasikan).

---

## 🚀 Langkah 1: Persiapan File (Local)
Sebelum mengunggah, jalankan perintah berikut di komputer lokal Anda:

```bash
# Optimasi aplikasi
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Build assets frontend
npm install && npm run build
```

---

## 🚀 Langkah 2: Konfigurasi Environment (.env)
Sesuaikan file `.env` di server hosting Anda dengan nilai berikut:

```env
APP_NAME="Websiteq"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://domain-anda.com
APP_TIMEZONE=Asia/Jakarta

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nama_db_hosting
DB_USERNAME=user_db_hosting
DB_PASSWORD=password_db_hosting

# PENTING: Untuk Skalabilitas Visitor Tracking
QUEUE_CONNECTION=database
SESSION_DRIVER=database
CACHE_STORE=file
```

---

## 🚀 Langkah 3: Database & Symlink
1. **Migrasi Database**:
   Jalankan perintah ini melalui terminal SSH atau gunakan menu "Import SQL" di phpMyAdmin.
   ```bash
   php artisan migrate --force
   ```

2. **Storage Link**:
   Agar gambar/logo muncul, buatlah symbolic link:
   ```bash
   php artisan storage:link
   ```

---

## ⚙️ Langkah 4: Konfigurasi Queue (Worker)
Karena sistem ini menggunakan **Visitor Tracking yang skalabel**, Anda **WAJIB** menjalankan Queue Worker.

### Opsi A: Menggunakan Supervisor (Rekomendasi - VPS)
Buat file konfigurasinya di server:
```ini
[program:websiteq-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /path/to/your/project/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
user=your_user
numprocs=1
redirect_stderr=true
stdout_logfile=/path/to/your/project/storage/logs/worker.log
```

### Opsi B: Menggunakan Cron Job (Shared Hosting)
Jika Anda di Shared Hosting (cPanel) dan tidak bisa menjalankan Supervisor, tambahkan Cron Job berikut (setiap menit):
```bash
* * * * * php /path/to/your/project/artisan schedule:run >> /dev/null 2>&1
```
*Catatan: Pastikan Anda menambahkan `->everyMinute();` untuk `queue:work` di `routes/console.php` jika menggunakan metode ini.*

---

## 🔒 Langkah 5: Keamanan Tambahan
1. **Folder Permissions**:
   Pastikan folder berikut memiliki izin tulis (biasanya 775 atau 755):
   - `storage/`
   - `bootstrap/cache/`

2. **Public Directory**:
   Pastikan `Document Root` domain Anda mengarah ke folder `/public`, bukan ke root project.

---

## ❓ Troubleshooting
- **Logo/Gambar Tidak Muncul**: Jalankan ulang `php artisan storage:link` atau cek permission folder `public/storage`.
- **Statistik Dashboard Tidak Update**: Cek apakah `queue:work` sudah berjalan.
- **Error 500**: Ubah `APP_DEBUG=true` sementara di `.env` untuk melihat detail error di browser.

---
**Politeknik Krakatau** - *Sistem Informasi Kampus Terintegrasi*

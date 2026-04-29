# Websiteq - Portal Kampus Politeknik Krakatau

Portal resmi kampus Politeknik Krakatau yang menyediakan informasi akademik, berita, dan layanan digital terintegrasi.

## 🚀 Fitur Utama

- **Informasi Publik**: Profil kampus, program studi, berita, pengumuman, testimoni alumni
- **Layanan Akademik**: Kalender akademik, jadwal kuliah, informasi fasilitas
- **Layanan Digital**: Sistem manajemen konten berbasis web
- **CMS Admin**: Panel admin untuk manajemen konten dengan role-based access
- **Responsive Design**: Kompatibel dengan semua perangkat

## 🛠️ Tech Stack

### Backend
- **Laravel 11**: Framework PHP untuk backend dan frontend
- **MySQL/MariaDB**: Database relasional
- **Blade Templates**: Template engine Laravel
- **Role-based Access Control**: Sistem otorisasi berbasis peran

### Frontend
- **Blade Templates**: Laravel Blade untuk rendering view
- **Bootstrap 5**: CSS framework untuk responsif
- **JavaScript (Vanilla)**: Interaktivitas frontend

## 📋 Prerequisites

- **PHP 8.2+**
- **Composer 2.x**
- **Node.js 18+**
- **MySQL 8.0+**

## 🚀 Instalasi Cepat

Untuk panduan lengkap langkah-demi-langkah, silakan baca:
👉 **[PANDUAN_CLONE.md](./PANDUAN_CLONE.md)**

### Ringkasan Setup:
```bash
# 1. Clone dengan Token & Masuk Folder
git clone https://<YOUR_TOKEN>@github.com/Daerobby96/WebQ.git && cd WebQ

# 2. Install Dependencies
composer install && npm install

# 3. Environment & Key
cp .env.example .env && php artisan key:generate

# 4. Database (Buat DB dulu di phpMyAdmin)
php artisan migrate --seed

# 5. Build Assets & Run
npm run build && php artisan serve
```


## 🔧 Konfigurasi

### Environment Variables

#### Backend (.env)
```env
APP_NAME="Websiteq"
APP_ENV=production
APP_KEY=base64:your-app-key
APP_DEBUG=false

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=websiteq
DB_USERNAME=your-db-username
DB_PASSWORD=your-db-password

MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-email-password
```

## 📊 Struktur Database

### Tabel Utama

- **users**: Data pengguna dengan role (admin, editor, operator, student, lecturer)
- **news**: Berita dan artikel kampus
- **announcements**: Pengumuman dengan prioritas dan tanggal kadaluarsa
- **programs**: Data program studi
- **pages**: Halaman statis
- **partners**: Mitra kampus
- **services**: Layanan kampus
- **facilities**: Fasilitas kampus
- **lecturers**: Data dosen
- **contact_infos**: Informasi kontak
- **menus**: Navigasi menu
- **settings**: Pengaturan sistem
- **tickets**: Sistem ticket dukungan

## 🔐 Role dan Permission

### Admin
- Full access ke semua fitur
- Manajemen user dan role
- Pengaturan sistem

### Editor
- Manajemen konten (berita, pengumuman)
- Upload media
- Moderasi konten

### Operator
- Input data akademik
- Manajemen jadwal
- Support teknis

### Student/Lecturer
- Akses informasi akademik
- SIAKAD access
- E-Library access

## 🌐 API Endpoints

### Public API
```
GET /api/news              # Daftar berita
GET /api/news/{id}         # Detail berita
GET /api/announcements     # Daftar pengumuman
GET /api/programs          # Daftar program studi
```

### Admin API (Authentication Required)
```
POST /admin/news           # Buat berita baru
PUT /admin/news/{id}       # Update berita
DELETE /admin/news/{id}    # Hapus berita
```

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Toggle tema
- **Accessibility**: WCAG 2.1 compliant
- **Performance**: Optimized loading dengan Laravel & Vite Asset Bundling
- **SEO Optimized**: Meta tags, structured data, sitemap

## 📱 Pages

- **/**: Homepage dengan berita terbaru dan informasi
- **/profil**: Profil kampus, visi misi
- **/program-studi**: Daftar program studi dengan detail
- **/akademik**: Kalender akademik dan informasi akademis
- **/berita**: Daftar berita kampus
- **/berita/{slug}**: Detail berita
- **/testimoni-alumni**: Testimoni alumni
- **/kontak**: Formulir kontak
- **/admin/**: Panel admin untuk manajemen konten

## 🔍 SEO & Analytics

- **Meta Tags**: Open Graph, Twitter Cards
- **Structured Data**: JSON-LD schema
- **Sitemap**: XML sitemap untuk search engines
- **Robots.txt**: Kontrol crawling

## 🚀 Deployment

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrated and seeded
- [ ] Assets built
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Web server configured (Apache/Nginx)

### Konfigurasi Web Server

#### Apache (.htaccess)
File `.htaccess` sudah disediakan untuk konfigurasi Apache.

#### Nginx
Perlu mengkonfigurasi root directory ke `public/`.

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Kontak

- **Email**: info@polkakarta.ac.id
- **Website**: https://polkakarta.ac.id

## 🙏 Acknowledgments

- Laravel Framework
- Bootstrap
- MySQL/MariaDB Database
- All contributors and supporters

---

**Politeknik Krakatau** - Kampus Teknologi Informasi Terdepan 🏆

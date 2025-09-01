# Portal Kampus Politeknik Krakatau

Portal resmi kampus Politeknik Krakatau yang menyediakan informasi akademik, berita, dan layanan digital terintegrasi.

## 🚀 Fitur Utama

- **Informasi Publik**: Profil kampus, program studi, berita, pengumuman
- **Layanan Akademik**: Kalender akademik, jadwal kuliah, beasiswa
- **Layanan Digital**: E-Library, SPMI, SIAKAD
- **CMS Admin**: Manajemen konten dengan role-based access
- **Chatbot**: Asisten virtual untuk informasi kampus
- **Responsive Design**: Kompatibel dengan semua perangkat

## 🛠️ Tech Stack

### Backend
- **Laravel 11**: Framework PHP untuk backend API
- **PostgreSQL**: Database relasional
- **Role-based Access Control**: Sistem otorisasi berbasis peran

### Frontend
- **Next.js 14**: React framework dengan App Router
- **TypeScript**: Type safety untuk JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Google Analytics**: Tracking dan analytics

## 📋 Prerequisites

- PHP 8.2 atau lebih tinggi
- Composer
- Node.js 18 atau lebih tinggi
- npm atau yarn
- PostgreSQL 12 atau lebih tinggi

## 🚀 Instalasi dan Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/polka-portal.git
cd polka-portal
```

### 2. Setup Backend (Laravel)

```bash
# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Setup database di .env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=polka_portal
DB_USERNAME=postgres
DB_PASSWORD=password

# Jalankan migrasi
php artisan migrate

# Seed data awal
php artisan db:seed

# Buat symbolic link untuk storage
php artisan storage:link
```

### 3. Setup Frontend (Next.js)

```bash
# Pindah ke direktori frontend
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Build aplikasi
npm run build
```

### 4. Jalankan Aplikasi

#### Development Mode

```bash
# Terminal 1: Laravel Backend
php artisan serve

# Terminal 2: Next.js Frontend
cd frontend
npm run dev
```

#### Production Build

```bash
# Build frontend untuk production
cd frontend
npm run build
npm start
```

## 🔧 Konfigurasi

### Environment Variables

#### Backend (.env)
```env
APP_NAME="Website Polka"
APP_ENV=production
APP_KEY=base64:your-app-key
APP_DEBUG=false

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=polka_portal
DB_USERNAME=your-db-username
DB_PASSWORD=your-db-password

MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-email-password
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_GA_ID=GA_MEASUREMENT_ID
```

## 📊 Database Schema

### Tabel Utama

- **users**: Data pengguna dengan role (admin, editor, operator, student, lecturer)
- **news**: Berita dan artikel kampus
- **announcements**: Pengumuman dengan prioritas dan tanggal kadaluarsa
- **programs**: Data program studi
- **migrations**: Riwayat migrasi database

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
- **Performance**: Optimized loading dengan Next.js
- **SEO Optimized**: Meta tags, structured data, sitemap

## 📱 Pages

- **/**: Homepage dengan banner PMB dan berita terbaru
- **/profil**: Profil kampus, visi misi, pimpinan
- **/program-studi**: Daftar program studi dengan detail
- **/akademik**: Kalender akademik, jadwal, beasiswa
- **/e-library**: Perpustakaan digital
- **/spmi**: Sistem Penjaminan Mutu Internal
- **/siakad**: Sistem Informasi Akademik
- **/kontak**: Formulir kontak dan FAQ
- **/chatbot**: Asisten virtual
- **/admin/**: Panel admin untuk manajemen konten

## 🔍 SEO & Analytics

- **Google Analytics**: Tracking pengunjung
- **Meta Tags**: Open Graph, Twitter Cards
- **Structured Data**: JSON-LD schema
- **Sitemap**: XML sitemap untuk search engines
- **Robots.txt**: Kontrol crawling

## 🚀 Deployment

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrated and seeded
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] CDN setup (optional)
- [ ] Monitoring tools configured

### Deployment Commands

```bash
# Build untuk production
npm run build

# Start production server
npm start

# Atau menggunakan PM2
pm2 start npm --name "polka-portal" -- start
```

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: support@polka.ac.id
- **Website**: https://polka.ac.id
- **Documentation**: [Link to docs]

## 🙏 Acknowledgments

- Laravel Framework
- Next.js Framework
- Tailwind CSS
- PostgreSQL Database
- All contributors and supporters

---

**Politeknik Krakatau** - Kampus Teknologi Informasi Terdepan 🏆

# 🚀 Dokumentasi Deployment - Portal Kampus Politeknik Krakatau

Dokumentasi lengkap untuk deploy aplikasi Portal Kampus Politeknik Krakatau di hosting.

## 📋 Daftar Isi

- [Struktur Project](#-struktur-project)
- [Persyaratan Server](#-persyaratan-server)
- [Metode Deployment](#-metode-deployment)
  - [Opsi 1: Shared Hosting (cPanel)](#opsi-1-shared-hosting-cpanel)
  - [Opsi 2: VPS/Cloud Server](#opsi-2-vpscloud-server)
  - [Opsi 3: Docker Deployment](#opsi-3-docker-deployment)
- [Konfigurasi Database](#-konfigurasi-database)
- [Environment Variables](#-environment-variables)
- [Troubleshooting](#-troubleshooting)

---

## 📁 Struktur Project

```
Webq/
├── app/                    # Laravel Backend
├── config/                 # Konfigurasi Laravel
├── database/               # Migration & Seeder
├── public/                 # Public Laravel (uploads, assets)
├── resources/              # Views Laravel (Blade)
├── routes/                 # Route Laravel
├── storage/                # Storage Laravel
├── frontend/               # Next.js Frontend
│   ├── src/app/            # App Router Next.js
│   ├── public/             # Public assets frontend
│   └── package.json
├── composer.json           # PHP Dependencies
├── package.json            # Node Dependencies (Laravel)
├── nginx.conf              # Konfigurasi Nginx
├── docker-compose.yml      # Docker Compose
└── Dockerfile.laravel      # Docker Laravel
```

---

## 🖥️ Persyaratan Server

### Minimal Requirements

| Komponen | Versi Minimal |
|----------|---------------|
| PHP | 8.2+ |
| Node.js | 18+ |
| PostgreSQL | 12+ |
| Composer | 2.0+ |
| NPM | 8+ |
| Web Server | Apache/Nginx |

### PHP Extensions (Wajib)

```bash
# Install extension PHP yang diperlukan
- pdo
- pdo_pgsql
- mbstring
- exif
- pcntl
- bcmath
- gd
- zip
- xml
- openssl
- json
- tokenizer
- ctype
- fileinfo
- intl
```

### Shared Hosting Support

✅ **Support**:
- cPanel dengan PHP 8.2+
- Database PostgreSQL atau MySQL
- SSH Access (opsional tapi direkomendasikan)
- Composer support

❌ **Tidak Support**:
- Node.js runtime (untuk production build harus dilakukan di lokal)

---

## 🚀 Metode Deployment

### Opsi 1: Shared Hosting (cPanel)

#### Langkah 1: Persiapan di Lokal

1. **Build Frontend Next.js**

```bash
# Pindah ke folder frontend
cd frontend

# Install dependencies
npm install

# Build untuk production
npm run build

# Hasil build akan ada di folder frontend/.next
```

2. **Export Static Site (Jika hosting tidak support Node.js)**

Edit [`frontend/next.config.ts`](frontend/next.config.ts):

```typescript
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  images: {
    unoptimized: true
  }
}
module.exports = nextConfig
```

```bash
npm run build
# Hasil static site di frontend/dist
```

#### Langkah 2: Upload ke cPanel

**A. Upload Backend Laravel**

```bash
# Compress folder project (tanpa node_modules dan vendor)
zip -r backend.zip app bootstrap config database public resources routes storage composer.json composer.lock artisan -x "*/node_modules/*" "*/vendor/*" "*/.git/*"

# Upload ke cPanel File Manager ke folder public_html atau subdomain
# Extract zip file
```

**B. Upload Frontend**

```bash
# Jika menggunakan static export
cd frontend
cp -r dist/* ../public/build/

# Atau upload folder .next jika hosting support Node.js
```

#### Langkah 3: Konfigurasi cPanel

1. **Setup Subdomain (Disarankan)**
   - Buat subdomain: `api.domain.com` untuk Laravel
   - Domain utama: `domain.com` untuk Next.js frontend

2. **Upload File**
   - Upload Laravel ke `public_html/api/` atau subdomain folder
   - Upload Next.js build ke `public_html/`

3. **Point Domain ke Public Folder Laravel**

```bash
# Di cPanel File Manager, edit struktur:
public_html/
├── api/                    # Laravel backend
│   ├── app/
│   ├── public/            # Document root untuk API
│   └── ...
├── index.html             # Frontend Next.js (static)
└── ...
```

4. **Setup Document Root**
   
   Di cPanel → Subdomains → Manage → Document Root: `public_html/api/public`

#### Langkah 4: Install Dependencies di cPanel

```bash
# Via SSH (jika tersedia)
cd ~/public_html/api
composer install --optimize-autoloader --no-dev

# Atau upload vendor folder dari lokal (jika tidak ada SSH)
# Compress folder vendor di lokal dan upload
```

#### Langkah 5: Konfigurasi Environment

1. **Copy Environment File**

```bash
cp .env.example .env
```

2. **Edit .env di cPanel File Manager**

```env
APP_NAME="Website Polka"
APP_ENV=production
APP_KEY=base64:your-generated-key
APP_DEBUG=false
APP_URL=https://api.domain.com

# Database (sesuaikan dengan yang dibuat di cPanel)
DB_CONNECTION=pgsql  # atau mysql jika menggunakan MySQL
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password

# Session & Cache
SESSION_DRIVER=file
CACHE_DRIVER=file
QUEUE_CONNECTION=database

# Mail (opsional)
MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-email-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@domain.com
MAIL_FROM_NAME="${APP_NAME}"
```

3. **Generate App Key**

```bash
php artisan key:generate
```

#### Langkah 6: Setup Database

1. **Buat Database di cPanel**
   - cPanel → PostgreSQL Database (atau MySQL Database)
   - Create Database
   - Create User
   - Add User to Database dengan ALL PRIVILEGES

2. **Import Migration**

```bash
php artisan migrate --force
php artisan db:seed --force
```

#### Langkah 7: Setup Storage & Permissions

```bash
# Buat symbolic link untuk storage
php artisan storage:link

# Set permissions (via cPanel File Manager)
# Folder storage dan bootstrap/cache: 755
```

#### Langkah 8: Konfigurasi .htaccess

Pastikan [`public/.htaccess`](public/.htaccess) sudah ada:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Handle X-XSRF-Token Header
    RewriteCond %{HTTP:x-xsrf-token} .
    RewriteRule .* - [E=HTTP_X_XSRF_TOKEN:%{HTTP:X-XSRF-Token}]

    # Redirect Trailing Slashes If Not A Folder...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Send Requests To Front Controller...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

#### Langkah 9: Optimasi Production

```bash
# Clear dan cache konfigurasi
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Optimize autoloader
composer dump-autoload --optimize
```

---

### Opsi 2: VPS/Cloud Server

#### Prerequisites

- Server dengan OS Ubuntu 22.04 LTS atau CentOS 8
- Root atau sudo access
- Domain yang sudah di-point ke server

#### Step 1: Install Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install PHP 8.2 dan extensions
sudo apt install software-properties-common -y
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update

sudo apt install -y php8.2 php8.2-fpm php8.2-pgsql php8.2-mbstring \
    php8.2-exif php8.2-pcntl php8.2-bcmath php8.2-gd php8.2-zip \
    php8.2-xml php8.2-curl php8.2-intl php8.2-tokenizer php8.2-fileinfo

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install Redis (opsional)
sudo apt install -y redis-server
```

#### Step 2: Setup Database

```bash
# Login ke PostgreSQL
sudo -u postgres psql

# Buat database dan user
CREATE DATABASE polka_portal;
CREATE USER polka_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE polka_portal TO polka_user;
\q
```

#### Step 3: Clone dan Setup Project

```bash
# Pindah ke web root
cd /var/www

# Clone repository (atau upload via SCP/SFTP)
sudo git clone https://github.com/your-username/polka-portal.git
cd polka-portal

# Install PHP dependencies
sudo composer install --optimize-autoloader --no-dev

# Setup environment
sudo cp .env.example .env
sudo nano .env  # Edit konfigurasi

# Generate key
sudo php artisan key:generate

# Setup permissions
sudo chown -R www-data:www-data /var/www/polka-portal
sudo chmod -R 755 /var/www/polka-portal/storage
sudo chmod -R 755 /var/www/polka-portal/bootstrap/cache

# Storage link
sudo php artisan storage:link

# Migrate database
sudo php artisan migrate --force
sudo php artisan db:seed --force

# Cache konfigurasi
sudo php artisan config:cache
sudo php artisan route:cache
sudo php artisan view:cache
```

#### Step 4: Build Frontend

```bash
# Pindah ke folder frontend
cd /var/www/polka-portal/frontend

# Install dependencies
sudo npm install

# Build untuk production
sudo npm run build
```

#### Step 5: Konfigurasi Nginx

Buat file konfigurasi: `/etc/nginx/sites-available/polka-portal`

```nginx
# Backend API - Laravel
server {
    listen 80;
    server_name api.yourdomain.com;
    root /var/www/polka-portal/public;
    index index.php index.html;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}

# Frontend - Next.js (dengan Node.js runtime)
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/polka-portal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 6: Setup PM2 untuk Next.js

```bash
# Install PM2
sudo npm install -g pm2

# Pindah ke folder frontend
cd /var/www/polka-portal/frontend

# Start dengan PM2
sudo pm2 start npm --name "polka-frontend" -- start

# Save PM2 config
sudo pm2 save
sudo pm2 startup systemd
```

#### Step 7: SSL dengan Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Generate SSL
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com

# Auto renew
sudo systemctl enable certbot.timer
```

---

### Opsi 3: Docker Deployment

#### Prerequisites

- Docker 20.10+
- Docker Compose 2.0+

#### Step 1: Clone Repository

```bash
git clone https://github.com/your-username/polka-portal.git
cd polka-portal
```

#### Step 2: Konfigurasi Environment

```bash
# Copy environment
cp .env.example .env

# Edit konfigurasi
nano .env
```

#### Step 3: Build dan Jalankan

```bash
# Build images
docker-compose build

# Jalankan container
docker-compose up -d

# Jalankan migrasi
docker-compose exec laravel php artisan migrate --force
docker-compose exec laravel php artisan db:seed --force

# Generate app key
docker-compose exec laravel php artisan key:generate

# Storage link
docker-compose exec laravel php artisan storage:link
```

#### Step 4: Verifikasi

```bash
# Cek status container
docker-compose ps

# Cek logs
docker-compose logs -f

# Akses aplikasi
# Frontend: http://localhost
# API: http://localhost/api
```

---

## 🗄️ Konfigurasi Database

### PostgreSQL (Recommended)

```env
DB_CONNECTION=pgsql
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=polka_portal
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### MySQL/MariaDB (Alternatif)

```env
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=polka_portal
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

**Note**: Jika menggunakan MySQL, pastikan untuk menjalankan migration yang sesuai.

---

## 🔧 Environment Variables

### Backend (.env)

```env
# Application
APP_NAME="Website Polka"
APP_ENV=production
APP_KEY=base64:your-app-key
APP_DEBUG=false
APP_URL=https://api.yourdomain.com

# Database
DB_CONNECTION=pgsql
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=polka_portal
DB_USERNAME=your_username
DB_PASSWORD=your_password

# Cache & Session
CACHE_DRIVER=file
SESSION_DRIVER=file
QUEUE_CONNECTION=database

# Mail (opsional)
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=587
MAIL_USERNAME=your_mail_username
MAIL_PASSWORD=your_mail_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@yourdomain.com
MAIL_FROM_NAME="${APP_NAME}"

# File Storage
FILESYSTEM_DISK=public
```

### Frontend (frontend/.env.local)

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=GA_MEASUREMENT_ID  # Opsional
```

---

## 🔍 Troubleshooting

### Error 500 - Internal Server Error

```bash
# Check Laravel logs
tail -f storage/logs/laravel.log

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan view:clear
```

### Permission Denied

```bash
# Fix permissions
sudo chown -R www-data:www-data /var/www/polka-portal
sudo chmod -R 755 /var/www/polka-portal/storage
sudo chmod -R 755 /var/www/polka-portal/bootstrap/cache
```

### Database Connection Error

```bash
# Test connection
php artisan tinker
>>> DB::connection()->getPdo();

# Check .env configuration
# Pastikan database, user, dan password sudah benar
```

### CORS Error

Tambahkan di [`config/cors.php`](config/cors.php):

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['https://yourdomain.com'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

### Storage File Not Found

```bash
# Re-create storage link
php artisan storage:link

# Pastikan folder storage/app/public ada
mkdir -p storage/app/public
```

### Next.js Build Error

```bash
# Clear Next.js cache
rm -rf frontend/.next
rm -rf frontend/node_modules

# Reinstall dan rebuild
cd frontend
npm install
npm run build
```

---

## 📞 Support

Jika mengalami kendala saat deployment:

1. Check log file: `storage/logs/laravel.log`
2. Pastikan semua requirements terpenuhi
3. Verifikasi environment variables
4. Check file permissions

---

**Selamat Deployment! 🎉**

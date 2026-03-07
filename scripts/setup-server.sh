#!/bin/bash

# Server Setup Script for Polka Portal
# Run this on a fresh Ubuntu 22.04 server

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Polka Portal Server Setup${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then
   echo -e "${RED}Error: Please run as root${NC}"
   exit 1
fi

# Configuration
DOMAIN=${1:-""}
EMAIL=${2:-""}

if [ -z "$DOMAIN" ]; then
    echo -e "${YELLOW}Usage: sudo ./setup-server.sh <domain> <email>${NC}"
    echo -e "${YELLOW}Example: sudo ./setup-server.com polka.ac.id admin@polka.ac.id${NC}"
    exit 1
fi

if [ -z "$EMAIL" ]; then
    echo -e "${YELLOW}Usage: sudo ./setup-server.sh <domain> <email>${NC}"
    echo -e "${YELLOW}Example: sudo ./setup-server.com polka.ac.id admin@polka.ac.id${NC}"
    exit 1
fi

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Update system
print_status "Updating system packages..."
apt update && apt upgrade -y

# Install basic packages
print_status "Installing basic packages..."
apt install -y \
    software-properties-common \
    curl \
    git \
    wget \
    vim \
    nano \
    htop \
    unzip \
    zip \
    certbot \
    python3-certbot-nginx \
    supervisor \
    nginx \
    redis-server

print_success "Basic packages installed"

# Install PostgreSQL
print_status "Installing PostgreSQL..."
apt install -y postgresql postgresql-contrib
systemctl enable postgresql
systemctl start postgresql
print_success "PostgreSQL installed"

# Install PHP 8.2
print_status "Installing PHP 8.2..."
add-apt-repository ppa:ondrej/php -y
apt update
apt install -y \
    php8.2-fpm \
    php8.2-pgsql \
    php8.2-redis \
    php8.2-mbstring \
    php8.2-xml \
    php8.2-curl \
    php8.2-zip \
    php8.2-gd \
    php8.2-intl \
    php8.2-bcmath \
    php8.2-soap

systemctl enable php8.2-fpm
systemctl start php8.2-fpm
print_success "PHP 8.2 installed"

# Install Node.js 18
print_status "Installing Node.js 18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs
print_success "Node.js installed"

# Install Composer
print_status "Installing Composer..."
curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer
print_success "Composer installed"

# Install Docker (optional)
print_status "Installing Docker..."
apt install -y docker.io docker-compose
groupadd docker 2>/dev/null || true
usermod -aG docker $SUDO_USER || true
systemctl enable docker
systemctl start docker
print_success "Docker installed"

# Setup PostgreSQL
print_status "Setting up PostgreSQL database..."
sudo -u postgres psql -c "CREATE USER polka_user WITH PASSWORD '$(openssl rand -base64 32)';" 2>/dev/null || true
sudo -u postgres psql -c "CREATE DATABASE polka_portal OWNER polka_user;" 2>/dev/null || true
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE polka_portal TO polka_user;"
print_success "Database configured"

# Create application directory
print_status "Creating application directory..."
mkdir -p /var/www/polka-portal
chown -R $SUDO_USER:$SUDO_USER /var/www/polka-portal
print_success "Directory created"

# Setup PHP-FPM Pool
print_status "Configuring PHP-FPM..."
cat > /etc/php/8.2/fpm/pool.d/polka-portal.conf <<EOF
[polka-portal]
user = www-data
group = www-data
listen = /run/php/polka-portal.sock
listen.owner = www-data
listen.group = www-data
pm = dynamic
pm.max_children = 20
pm.start_servers = 5
pm.min_spare_servers = 3
pm.max_spare_servers = 10
pm.max_requests = 500
php_admin_value[upload_max_filesize] = 50M
php_admin_value[post_max_size] = 50M
EOF

systemctl restart php8.2-fpm
print_success "PHP-FPM configured"

# Setup Nginx
print_status "Configuring Nginx..."

# Remove default site
rm -f /etc/nginx/sites-enabled/default

# Create Nginx config
cat > /etc/nginx/sites-available/polka-portal <<EOF
# Backend API
server {
    listen 80;
    server_name api.$DOMAIN;
    root /var/www/polka-portal/public;
    index index.php;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # PHP-FPM
    location ~ \\.php\$ {
        fastcgi_pass unix:/run/php/polka-portal.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME \$realpath_root\$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
        fastcgi_connect_timeout 60s;
        fastcgi_send_timeout 60s;
        fastcgi_read_timeout 60s;
    }

    # Laravel
    location / {
        try_files \$uri \$uri/ /index.php?\$query_string;
    }

    # Deny access to sensitive files
    location ~ /\\. {
        deny all;
    }

    location ~ ^/(\\.env|\\.git|composer\\.|package\\.|phpunit) {
        deny all;
    }

    # Static files caching
    location ~* \\.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)\$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # Logging
    access_log /var/log/nginx/polka-api-access.log;
    error_log /var/log/nginx/polka-api-error.log;
}

# Frontend
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    root /var/www/polka-portal/frontend/dist;
    index index.html;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Static assets caching
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot|webp)\$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # Logging
    access_log /var/log/nginx/polka-frontend-access.log;
    error_log /var/log/nginx/polka-frontend-error.log;
}
EOF

ln -sf /etc/nginx/sites-available/polka-portal /etc/nginx/sites-enabled/
nginx -t && systemctl restart nginx
print_success "Nginx configured"

# Setup SSL with Let's Encrypt
print_status "Setting up SSL certificate..."
certbot --nginx -d $DOMAIN -d www.$DOMAIN -d api.$DOMAIN --non-interactive --agree-tos --email $EMAIL
print_success "SSL certificate installed"

# Setup Supervisor
print_status "Configuring Supervisor..."
cat > /etc/supervisor/conf.d/polka-worker.conf <<EOF
[program:polka-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/polka-portal/artisan queue:work --sleep=3 --tries=3 --max-time=3600
directory=/var/www/polka-portal
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/var/log/polka-worker.log
EOF

supervisorctl reread
supervisorctl update
print_success "Supervisor configured"

# Setup cron
print_status "Setting up cron jobs..."
(crontab -l 2>/dev/null; echo "* * * * * cd /var/www/polka-portal && php artisan schedule:run >> /dev/null 2>&1") | crontab -
print_success "Cron jobs configured"

# Create backup script
print_status "Creating backup script..."
cat > /var/www/polka-portal/backup.sh <<'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/polka-portal"
mkdir -p $BACKUP_DIR

# Backup database
pg_dump -U polka_user polka_portal | gzip > $BACKUP_DIR/db_backup_$DATE.sql.gz

# Backup storage
tar -czf $BACKUP_DIR/storage_backup_$DATE.tar.gz -C /var/www/polka-portal storage/app

# Keep only last 7 days
find $BACKUP_DIR -type f -mtime +7 -delete

echo "Backup completed: $DATE"
EOF

chmod +x /var/www/polka-portal/backup.sh

# Add backup to cron
(crontab -l 2>/dev/null; echo "0 2 * * * /var/www/polka-portal/backup.sh") | crontab -
print_success "Backup script created"

# Setup firewall
print_status "Configuring firewall..."
if command -v ufw &> /dev/null; then
    ufw default deny incoming
    ufw default allow outgoing
    ufw allow ssh
    ufw allow http
    ufw allow https
    ufw --force enable
    print_success "Firewall configured"
else
    print_warning "UFW not installed, skipping firewall setup"
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Server Setup Completed!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo -e "  1. Clone your repository: ${YELLOW}cd /var/www/polka-portal && git clone <your-repo> .${NC}"
echo -e "  2. Run deploy script: ${YELLOW}cd /var/www/polka-portal && sudo ./scripts/deploy.sh production${NC}"
echo -e "  3. Configure .env file dengan database credentials${NC}"
echo ""
echo -e "${BLUE}Domain Configuration:${NC}"
echo -e "  Frontend: ${YELLOW}https://$DOMAIN${NC}"
echo -e "  API: ${YELLOW}https://api.$DOMAIN${NC}"
echo -e "  Admin: ${YELLOW}https://$DOMAIN/admin${NC}"
echo ""
echo -e "${BLUE}Useful Commands:${NC}"
echo -e "  View logs: ${YELLOW}tail -f /var/www/polka-portal/storage/logs/laravel.log${NC}"
echo -e "  Restart services: ${YELLOW}sudo systemctl restart nginx php8.2-fpm${NC}"
echo -e "  Database: ${YELLOW}sudo -u postgres psql polka_portal${NC}"
echo ""

#!/bin/bash

# ============================================================
# Deployment Script for Portal Kampus Politeknik Krakatau
# ============================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored messages
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should not be run as root"
   exit 1
fi

# ============================================================
# CONFIGURATION
# ============================================================
DEPLOY_TYPE="${1:-vps}"  # vps, shared, atau docker
APP_ENV="${2:-production}"

echo "=========================================="
echo "  Portal Kampus Deployment Script"
echo "=========================================="
echo ""
print_status "Deployment Type: $DEPLOY_TYPE"
print_status "Environment: $APP_ENV"
echo ""

# ============================================================
# PRE-DEPLOYMENT CHECKS
# ============================================================
print_status "Running pre-deployment checks..."

# Check PHP version
if command -v php &> /dev/null; then
    PHP_VERSION=$(php -v | grep -oP 'PHP \K[0-9]+\.[0-9]+')
    print_status "PHP Version: $PHP_VERSION"
else
    print_error "PHP is not installed"
    exit 1
fi

# Check Composer
if ! command -v composer &> /dev/null; then
    print_error "Composer is not installed"
    exit 1
fi
print_success "Composer found"

# Check Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed"
    exit 1
fi
NODE_VERSION=$(node -v)
print_status "Node.js Version: $NODE_VERSION"

# Check NPM
if ! command -v npm &> /dev/null; then
    print_error "NPM is not installed"
    exit 1
fi
print_success "NPM found"

# ============================================================
# BACKEND DEPLOYMENT
# ============================================================
print_status "Starting Backend Deployment..."

# Install PHP dependencies
print_status "Installing PHP dependencies..."
composer install --optimize-autoloader --no-dev --no-interaction

# Check if .env exists
if [ ! -f .env ]; then
    print_warning ".env file not found. Creating from .env.example..."
    if [ -f .env.example ]; then
        cp .env.example .env
        print_status "Please edit .env file with your configuration"
    else
        print_error ".env.example not found!"
        exit 1
    fi
fi

# Generate application key
if grep -q "APP_KEY=$" .env || grep -q "APP_KEY=base64:your-app-key" .env; then
    print_status "Generating application key..."
    php artisan key:generate
fi

# Run migrations
print_status "Running database migrations..."
php artisan migrate --force --no-interaction

# Run seeders (optional)
read -p "Run database seeders? (y/n): " run_seeders
if [[ $run_seeders =~ ^[Yy]$ ]]; then
    print_status "Running database seeders..."
    php artisan db:seed --force --no-interaction
fi

# Storage link
print_status "Creating storage link..."
php artisan storage:link || print_warning "Storage link already exists"

# Cache optimization
print_status "Optimizing cache..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

print_success "Backend deployment completed!"

# ============================================================
# FRONTEND DEPLOYMENT
# ============================================================
print_status "Starting Frontend Deployment..."

if [ -d "frontend" ]; then
    cd frontend
    
    # Install dependencies
    print_status "Installing frontend dependencies..."
    npm ci --production=false
    
    # Build frontend
    print_status "Building frontend..."
    npm run build
    
    print_success "Frontend build completed!"
    
    cd ..
else
    print_warning "Frontend folder not found, skipping..."
fi

# ============================================================
# PERMISSIONS
# ============================================================
print_status "Setting up permissions..."

# Set proper permissions
chmod -R 755 storage bootstrap/cache
chmod -R 775 storage/logs storage/app storage/framework

touch storage/logs/laravel.log
chmod 664 storage/logs/laravel.log

print_success "Permissions set!"

# ============================================================
# POST-DEPLOYMENT
# ============================================================
print_status "Running post-deployment tasks..."

# Clear old caches
php artisan cache:clear

# Restart queue workers if using
# php artisan queue:restart

# Health check
print_status "Running health check..."
php artisan --version

echo ""
echo "=========================================="
print_success "Deployment completed successfully!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Configure your web server (Apache/Nginx)"
echo "2. Set up SSL certificate (Let's Encrypt recommended)"
echo "3. Configure your domain DNS"
echo "4. Test the application"
echo ""
echo "Useful commands:"
echo "  - View logs: tail -f storage/logs/laravel.log"
echo "  - Clear cache: php artisan cache:clear"
echo "  - Restart: php artisan optimize:clear"
echo ""

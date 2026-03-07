#!/bin/bash

# Deploy Script for Polka Portal
# Usage: ./deploy.sh [environment]

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="Polka Portal"
APP_DIR="/var/www/polka-portal"
BACKEND_DIR="$APP_DIR"
FRONTEND_DIR="$APP_DIR/frontend"
ENV=${1:-production}

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Deploying $APP_NAME${NC}"
echo -e "${BLUE}  Environment: $ENV${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if running as root for production
if [ "$ENV" = "production" ] && [ "$EUID" -ne 0 ]; then
   echo -e "${RED}Error: Production deploy requires root privileges${NC}"
   echo "Please run: sudo ./deploy.sh production"
   exit 1
fi

# Function to print status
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

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check git
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed"
        exit 1
    fi
    
    # Check PHP (for production)
    if [ "$ENV" = "production" ]; then
        if ! command -v php &> /dev/null; then
            print_error "PHP is not installed"
            exit 1
        fi
        
        if ! command -v composer &> /dev/null; then
            print_error "Composer is not installed"
            exit 1
        fi
        
        if ! command -v npm &> /dev/null; then
            print_error "npm is not installed"
            exit 1
        fi
    fi
    
    print_success "Prerequisites check passed"
}

# Setup directories
setup_directories() {
    print_status "Setting up directories..."
    
    if [ "$ENV" = "production" ]; then
        mkdir -p $APP_DIR
        mkdir -p /var/backups/polka-portal
        mkdir -p /var/log/polka-portal
    fi
    
    print_success "Directories created"
}

# Deploy backend
deploy_backend() {
    print_status "Deploying Backend (Laravel)..."
    
    cd $BACKEND_DIR
    
    # Pull latest code
    if [ -d ".git" ]; then
        print_status "Pulling latest code..."
        git pull origin main
    fi
    
    # Install dependencies
    print_status "Installing PHP dependencies..."
    if [ "$ENV" = "production" ]; then
        composer install --no-dev --optimize-autoloader --no-interaction
    else
        composer install --no-interaction
    fi
    
    # Setup environment
    if [ ! -f ".env" ]; then
        print_warning ".env file not found, copying from example..."
        cp .env.example .env
        
        if [ "$ENV" = "production" ]; then
            print_warning "Please edit .env file with production values!"
            print_warning "File location: $BACKEND_DIR/.env"
        fi
    fi
    
    # Generate key if not exists
    if ! grep -q "APP_KEY=base64" .env; then
        print_status "Generating application key..."
        php artisan key:generate
    fi
    
    # Run migrations
    print_status "Running database migrations..."
    php artisan migrate --force --no-interaction
    
    # Clear and cache
    print_status "Caching configuration..."
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    
    # Set permissions
    if [ "$ENV" = "production" ]; then
        print_status "Setting file permissions..."
        chown -R www-data:www-data storage bootstrap/cache
        chmod -R 775 storage bootstrap/cache
    fi
    
    print_success "Backend deployed successfully"
}

# Deploy frontend
deploy_frontend() {
    print_status "Deploying Frontend (Next.js)..."
    
    cd $FRONTEND_DIR
    
    # Setup environment
    if [ ! -f ".env.local" ]; then
        print_warning ".env.local not found, copying from example..."
        if [ -f ".env.example" ]; then
            cp .env.example .env.local
        else
            echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
        fi
    fi
    
    # Install dependencies
    print_status "Installing Node dependencies..."
    npm ci
    
    # Build
    print_status "Building frontend..."
    if [ "$ENV" = "production" ]; then
        npm run build
    else
        npm run build
    fi
    
    print_success "Frontend deployed successfully"
}

# Restart services
restart_services() {
    if [ "$ENV" = "production" ]; then
        print_status "Restarting services..."
        
        # Restart PHP-FPM
        if systemctl is-active --quiet php8.2-fpm; then
            systemctl restart php8.2-fpm
            print_success "PHP-FPM restarted"
        fi
        
        # Restart Nginx
        if systemctl is-active --quiet nginx; then
            systemctl restart nginx
            print_success "Nginx restarted"
        fi
        
        # Restart Supervisor workers
        if command -v supervisorctl &> /dev/null; then
            supervisorctl restart all
            print_success "Queue workers restarted"
        fi
    fi
}

# Health check
health_check() {
    print_status "Performing health check..."
    
    # Check backend
    if [ -f "$BACKEND_DIR/artisan" ]; then
        cd $BACKEND_DIR
        php artisan --version > /dev/null 2>&1
        if [ $? -eq 0 ]; then
            print_success "Backend is healthy"
        else
            print_error "Backend health check failed"
            exit 1
        fi
    fi
    
    # Check frontend build
    if [ -d "$FRONTEND_DIR/dist" ] || [ -d "$FRONTEND_DIR/.next" ]; then
        print_success "Frontend build exists"
    else
        print_warning "Frontend build directory not found"
    fi
    
    print_success "Health check completed"
}

# Cleanup
cleanup() {
    print_status "Cleaning up..."
    
    # Clear old logs (keep last 7 days)
    if [ "$ENV" = "production" ]; then
        find /var/log/polka-portal -name "*.log" -mtime +7 -delete 2>/dev/null || true
    fi
    
    # Clear npm cache
    npm cache clean --force 2>/dev/null || true
    
    print_success "Cleanup completed"
}

# Main deployment flow
main() {
    print_status "Starting deployment process..."
    
    check_prerequisites
    setup_directories
    deploy_backend
    deploy_frontend
    restart_services
    health_check
    cleanup
    
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  Deployment Completed Successfully!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    
    if [ "$ENV" = "production" ]; then
        echo -e "${BLUE}Application URLs:${NC}"
        echo -e "  Frontend: ${YELLOW}https://your-domain.com${NC}"
        echo -e "  Backend API: ${YELLOW}https://api.your-domain.com${NC}"
        echo -e "  Admin: ${YELLOW}https://your-domain.com/admin${NC}"
        echo ""
        echo -e "${BLUE}Useful commands:${NC}"
        echo -e "  View logs: ${YELLOW}tail -f /var/www/polka-portal/storage/logs/laravel.log${NC}"
        echo -e "  Restart: ${YELLOW}sudo systemctl restart nginx php8.2-fpm${NC}"
    else
        echo -e "${BLUE}To start development server:${NC}"
        echo -e "  Backend: ${YELLOW}cd $BACKEND_DIR && php artisan serve${NC}"
        echo -e "  Frontend: ${YELLOW}cd $FRONTEND_DIR && npm run dev${NC}"
    fi
    
    echo ""
}

# Run main function
main

# POKOLANE Setup Guide

Complete step-by-step guide to get POKOLANE running locally.

## System Requirements

- **PHP**: 8.0 or higher
- **Node.js**: 14.0 or higher
- **MySQL**: 5.7 or higher
- **Composer**: Latest version
- **npm or yarn**: Latest version

## Quick Start (5 minutes)

### Backend Setup

```bash
# 1. Navigate to Laravel directory
cd laravel

# 2. Install PHP dependencies
composer install

# 3. Copy environment file
cp .env.example .env

# 4. Generate application key
php artisan key:generate

# 5. Configure database (edit .env file)
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_DATABASE=pokolane
# DB_USERNAME=root
# DB_PASSWORD=

# 6. Run migrations and seed
php artisan migrate:fresh --seed

# 7. Start Laravel server
php artisan serve
```

Server runs on: `http://localhost:8000`

### Frontend Setup

```bash
# 1. Navigate to React directory (new terminal)
cd react

# 2. Install dependencies
npm install

# 3. Create .env file
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env

# 4. Start React app
npm start
```

App opens on: `http://localhost:3000`

## Detailed Setup

### Step 1: Clone or Download Project

```bash
# If using git
git clone <repository-url>
cd pokolane

# Or extract ZIP file
unzip pokolane.zip
cd pokolane
```

### Step 2: Database Setup

#### Option A: MySQL Command Line

```bash
# Create database
mysql -u root -p
CREATE DATABASE pokolane;
EXIT;
```

#### Option B: phpMyAdmin
1. Open phpMyAdmin
2. Click "New"
3. Create database named `pokolane`

### Step 3: Laravel Backend Configuration

```bash
cd laravel
```

**Edit `.env` file with your database credentials:**

```env
APP_NAME=Pokolane
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pokolane
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost:8000
SESSION_DOMAIN=localhost
```

**Install and migrate database:**

```bash
# Install dependencies
composer install

# Generate key
php artisan key:generate

# Run migrations (creates tables)
php artisan migrate:fresh --seed

# If migrations fail, try:
php artisan migrate:fresh
php artisan db:seed
```

**Start Laravel server:**

```bash
php artisan serve
# or specify port
php artisan serve --port=8000
```

### Step 4: React Frontend Setup

```bash
cd react
```

**Create `.env` file:**

```bash
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env
```

**Install and start:**

```bash
# Install dependencies
npm install

# Start development server
npm start

# For custom port:
PORT=3001 npm start
```

## Demo Credentials

### Admin Login
- **Email**: owner@pokolane.com
- **Password**: password123
- **Role**: OWNER

### Alternative Admin
- **Email**: staff@pokolane.com
- **Password**: password123
- **Role**: STAFF

## Verify Installation

### Backend Check (Terminal)
```bash
# If you see this, backend is working:
# [2024-01-15 10:30:45] Local:   http://127.0.0.1:8000
# [2024-01-15 10:30:45] Press Ctrl+C to stop
```

### Frontend Check (Browser)
```
Open: http://localhost:3000
You should see the QR Entry Page
```

### API Check (Browser/Curl)
```bash
# Test API connection
curl http://localhost:8000/api/menu/categories

# Should return JSON array of categories
```

## Troubleshooting

### Problem: "Cannot find module" in React
```bash
cd react
rm -rf node_modules package-lock.json
npm install
npm start
```

### Problem: Laravel migration fails
```bash
# Drop all tables and restart
php artisan migrate:fresh --seed

# Or manually:
php artisan migrate:rollback --step=10
php artisan migrate
php artisan db:seed
```

### Problem: CORS errors in browser console
Edit `laravel/config/cors.php`:
```php
'allowed_origins' => ['http://localhost:3000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

### Problem: Port 8000 or 3000 already in use

**For Laravel (use different port):**
```bash
php artisan serve --port=8001
```

**For React:**
```bash
PORT=3001 npm start
```
Then update `.env` in React:
```
REACT_APP_API_URL=http://localhost:8001/api
```

### Problem: "Column not found" database error
```bash
# Reset everything

php artisan db:seed
```

### Problem: Blank page or 404 errors
1. Check both servers are running
2. Check `.env` files are correct
3. Open browser console (F12) for error messages
4. Check `REACT_APP_API_URL` matches Laravel URL

## Using the Application

### For Customers

1. **Access Menu**:
   - Go to `http://localhost:3000`
   - Scan QR code OR enter table number (1-10)
   - Click "Continue to Menu"

2. **Browse & Order**:
   - Filter by category
   - View items with prices
   - Add items to cart
   - Enter special requests

3. **Checkout**:
   - Select payment method
   - Review order
   - Confirm order

4. **Track Order**:
   - See real-time status updates
   - Check estimated time

### For Admin

1. **Login**:
   - Go to `http://localhost:3000/admin/login`
   - Use demo credentials above
   - Click Login

2. **Dashboard**:
   - See active orders count
   - View revenue stats
   - Quick access to management pages

3. **Manage Orders**:
   - View all orders
   - Update order status
   - See order details

4. **Manage Menu**:
   - Add new items
   - Edit existing items
   - Toggle availability
   - Delete items

5. **Manage Tables**:
   - Create new tables
   - View QR codes
   - Update table status

## File Structure Overview

```
laravel/
  app/Models/              # Database models
  app/Http/Controllers/    # API controllers
  database/migrations/     # Database schemas
  routes/api.php          # API routes
  
react/
  src/pages/              # Page components
  src/components/         # Reusable components
  src/store/              # Redux store
  src/api/                # API service
  src/styles/             # CSS files
```

## Common Tasks

### Add New Menu Item via Admin UI
1. Login to admin
2. Go to Menu Management
3. Fill form and click "Add Item"

### Reset Database
```bash
cd laravel
php artisan migrate:fresh --seed
```

### View Database in phpMyAdmin
1. Open phpMyAdmin
2. Click database "pokolane"
3. View tables and data

### Check API Response
```bash
# Get all categories
curl http://localhost:8000/api/menu/categories

# Get tables
curl http://localhost:8000/api/tables
```

## Performance Tips

1. **Clear Browser Cache**: Ctrl+Shift+Delete
2. **Clear Laravel Cache**: `php artisan cache:clear`
3. **Restart Services**: Kill and restart both servers
4. **Check Logs**: 
   - Backend: `storage/logs/laravel.log`
   - Frontend: Browser console (F12)

## Production Deployment

For deploying to production:

1. **Backend**:
   - Use `.env.production`
   - Set `APP_DEBUG=false`
   - Configure proper database
   - Run migrations on production server

2. **Frontend**:
   - Build: `npm run build`
   - Deploy `build/` folder to hosting

## Getting Help

### Check Logs
```bash
# Laravel logs
tail -f laravel/storage/logs/laravel.log

# Browser console
F12 → Console tab
```

### Common Error Messages

| Error | Solution |
|-------|----------|
| "Connection refused" | Backend not running |
| "404 Not Found" | Wrong API URL in `.env` |
| "Module not found" | Run `npm install` |
| "Table not found" | Run migrations: `php artisan migrate` |
| "CORS error" | Check `config/cors.php` |

## Next Steps

After successful setup:

1. Explore the admin dashboard
2. Create a test order through customer UI
3. Update order status in admin panel
4. Add new menu items
5. Create new tables with QR codes
6. Customize branding and colors in CSS

## Support

For issues not covered here:
1. Check the README.md for feature details
2. Review browser console (F12) for errors
3. Check Laravel logs in `storage/logs/`
4. Verify all services are running

---

**Happy using POKOLANE!**

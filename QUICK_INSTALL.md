# POKOLANE - Quick Installation (5 Minutes)

## Step 1: Backend Setup

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```

**Backend runs on**: `http://localhost:8000`

## Step 2: Frontend Setup (New Terminal)

```bash
cd react
npm install
npm start
```

**Frontend runs on**: `http://localhost:3000`

## Step 3: Test the Application

### Customer Testing:
1. Go to `http://localhost:3000`
2. Click "Scan QR" or enter Table 1
3. Browse menu by category
4. Add items to cart
5. Checkout with payment method
6. Track order status

### Admin Testing:
1. Go to `http://localhost:3000/admin/login`
2. Use credentials:
   - **Email**: `owner@pokolane.com`
   - **Password**: `password123`
3. Manage orders, menu, and tables

## Database Setup

**MySQL Database Name**: `pokolane_menu`

If database doesn't exist, create it:
```bash
mysql -u root -p
CREATE DATABASE pokolane_menu;
```

## Troubleshooting

### Missing `artisan` file?
The `artisan` file is now included in the laravel folder. Make sure you have:
- `/laravel/artisan`
- `/laravel/composer.json`
- `/laravel/bootstrap/app.php`

If you still have issues:
1. Ensure PHP 8.1+ is installed: `php -v`
2. Ensure Composer is installed: `composer -v`
3. Clear cache: `php artisan cache:clear`

### Port Already in Use?
- Backend: `php artisan serve --port=8001`
- Frontend: `npm start -- --port 3001`

### Database Connection Error?
Edit `/laravel/.env`:
```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pokolane_menu
DB_USERNAME=root
DB_PASSWORD=
```

## Files Included

- `/laravel` - Complete Laravel backend with artisan, models, controllers, migrations
- `/react` - Complete React frontend with Redux, pages, components
- `SETUP_GUIDE.md` - Detailed setup instructions
- `PROJECT_SUMMARY.md` - Architecture overview
- `.env.example` - Environment configuration template

## Next Steps

1. ✅ Install dependencies
2. ✅ Setup database
3. ✅ Run both servers
4. ✅ Test customer flow
5. ✅ Test admin dashboard
6. ✅ Customize as needed
7. ✅ Deploy to production

**Questions?** Check SETUP_GUIDE.md for detailed instructions.

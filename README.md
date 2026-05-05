# POKOLANE - Smart QR Menu System

A complete restaurant menu ordering system with real-time order management, built with Laravel backend and React frontend.

## Features

### Customer Features
- **QR Code Scanning**: Scan table-specific QR codes to access the menu
- **Digital Menu**: Browse menu items organized by categories (Grill, Fry, Soup, Rice, Fast Food, Drink, Beer)
- **Shopping Cart**: Add/remove items, adjust quantities with LocalStorage persistence
- **Checkout**: Submit orders with special requests and payment method selection
- **Real-time Order Status**: Track order status from pending to completion with live polling updates

### Admin Features
- **Secure Login**: Role-based authentication (OWNER/STAFF)
- **Orders Management**: View all orders, update statuses in real-time
- **Menu Management**: Add, edit, delete menu items, toggle availability
- **Table Management**: Create tables, manage table status, generate QR codes
- **Dashboard**: View active orders, revenue analytics, order statistics

## Tech Stack

### Backend
- **Framework**: Laravel 10
- **Database**: MySQL
- **API**: RESTful API with Sanctum authentication
- **QR Code**: SimpleSoftwareIO QrCode library

### Frontend
- **Framework**: React 18
- **State Management**: Redux with Redux Toolkit
- **UI Framework**: Bootstrap 5
- **Styling**: Custom CSS with orange color scheme (#ff6b35, #f7931e)
- **API Client**: Axios
- **QR Scanner**: html5-qrcode
- **QR Generator**: qrcode.react

## Project Structure

```
project/
├── laravel/                    # Backend
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   │   ├── AuthController.php
│   │   │   ├── MenuController.php
│   │   │   ├── OrderController.php
│   │   │   └── TableController.php
│   │   └── Models/
│   │       ├── User.php
│   │       ├── Category.php
│   │       ├── MenuItem.php
│   │       ├── Order.php
│   │       ├── OrderItem.php
│   │       └── RestaurantTable.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/DatabaseSeeder.php
│   └── routes/api.php
│
├── react/                      # Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── customer/
│   │   │   │   ├── QREntryPage.js
│   │   │   │   ├── MenuPage.js
│   │   │   │   ├── CheckoutPage.js
│   │   │   │   └── OrderStatusPage.js
│   │   │   └── admin/
│   │   │       ├── AdminLoginPage.js
│   │   │       ├── AdminDashboard.js
│   │   │       ├── OrdersManagement.js
│   │   │       ├── MenuManagement.js
│   │   │       └── TableManagement.js
│   │   ├── components/
│   │   │   ├── customer/
│   │   │   │   ├── Header.js
│   │   │   │   ├── CategoryFilter.js
│   │   │   │   ├── MenuGrid.js
│   │   │   │   ├── ItemCard.js
│   │   │   │   └── CartSidebar.js
│   │   │   └── common/
│   │   │       ├── Navbar.js
│   │   │       └── ProtectedRoute.js
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── menuSlice.js
│   │   │   │   ├── cartSlice.js
│   │   │   │   ├── ordersSlice.js
│   │   │   │   └── adminSlice.js
│   │   │   ├── hooks.js
│   │   │   └── store.js
│   │   ├── api/api.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   └── helpers.js
│   │   ├── styles/index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
│
└── README.md

```

## Installation & Setup

### Prerequisites
- PHP 8.0+
- Composer
- Node.js 14+
- npm or yarn
- MySQL 5.7+

### Backend Setup (Laravel)

1. Navigate to the Laravel directory:
```bash
cd laravel
```

2. Install dependencies:
```bash
composer install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure your database in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pokolane
DB_USERNAME=root
DB_PASSWORD=
```

5. Generate application key:
```bash
php artisan key:generate
```

6. Run migrations and seed the database:
```bash
php artisan migrate:fresh --seed
```

7. Start the Laravel development server:
```bash
php artisan serve
```

The backend will be available at `http://localhost:8000`

### Frontend Setup (React)

1. Navigate to the React directory:
```bash
cd react
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
REACT_APP_API_URL=http://localhost:8000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## Database Seeding

The application comes pre-seeded with:
- **2 Users**: 
  - Owner: owner@pokolane.com / password123
  - Staff: staff@pokolane.com / password123
- **7 Categories**: Grill, Fry, Soup, Rice, Fast Food, Drink, Beer
- **20+ Menu Items**: Sample items for each category
- **10 Tables**: Table T1 to T10 with QR codes

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout (Protected)
- `GET /api/auth/user` - Get current user (Protected)

### Menu
- `GET /api/menu/categories` - Get all categories
- `GET /api/menu/items` - Get all menu items
- `GET /api/menu/items/{id}` - Get menu item by ID
- `POST /api/menu/items` - Create menu item (Protected)
- `PUT /api/menu/items/{id}` - Update menu item (Protected)
- `DELETE /api/menu/items/{id}` - Delete menu item (Protected)
- `PATCH /api/menu/items/{id}/toggle-availability` - Toggle availability (Protected)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/{tableId}` - Get orders by table
- `GET /api/orders/detail/{id}` - Get order by ID
- `GET /api/orders` - Get all orders (Protected)
- `GET /api/orders/active` - Get active orders (Protected)
- `PUT /api/orders/{id}/status` - Update order status (Protected)

### Tables
- `GET /api/tables` - Get all tables
- `GET /api/tables/{id}` - Get table by ID
- `GET /api/tables/{id}/qr` - Get QR code for table
- `POST /api/tables` - Create table (Protected)
- `PUT /api/tables/{id}` - Update table (Protected)
- `DELETE /api/tables/{id}` - Delete table (Protected)
- `POST /api/tables/{id}/qr` - Generate QR code (Protected)
- `PATCH /api/tables/{id}/status` - Update table status (Protected)

## Usage

### Customer Flow
1. Customer scans QR code at table or enters table number
2. Browsed menu items organized by categories
3. Add items to cart, customize with special requests
4. Proceed to checkout and submit order
5. Track order status in real-time (updates every 2-3 seconds)

### Admin Flow
1. Login with admin credentials
2. View dashboard with active orders and revenue
3. Manage orders (view details, update status)
4. Manage menu (add/edit/delete items, toggle availability)
5. Manage tables (create/edit, generate QR codes, update status)

## Color Scheme

- **Primary Orange**: #ff6b35
- **Secondary Orange**: #f7931e
- **White**: #ffffff
- **Dark**: #343a40
- **Gray**: #6c757d

## Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)

## Features Details

### Real-time Order Updates
Orders automatically update every 2-3 seconds using API polling. No manual refresh needed.

### LocalStorage Persistence
Shopping cart persists in browser, so customers don't lose items if they refresh the page.

### QR Code Generation
Admin can generate unique QR codes for each table. Scanning leads directly to the menu with table context.

### Order Status Tracking
8 status stages: Pending → Confirmed → Preparing → Ready → Completed

## Troubleshooting

### CORS Issues
If you encounter CORS errors, make sure to add the frontend URL to Laravel's `config/cors.php`:
```php
'allowed_origins' => ['http://localhost:3000'],
```

### Database Connection Error
Ensure MySQL is running and your `.env` credentials are correct.

### Port Already in Use
- Laravel: Change in `php artisan serve --port=8001`
- React: Change in `.env` with `PORT=3001`

## Future Enhancements

- Payment gateway integration
- Email order notifications
- SMS notifications for order status
- Kitchen display system (KDS)
- User ratings and reviews
- Order history and reorder functionality
- Multi-language support
- Dark mode

## License

This project is open source and available under the MIT License.

## Support

For support, please contact support@pokolane.com or create an issue in the repository.

<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\MenuItem;
use App\Models\RestaurantTable;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin Owner',
            'email' => 'owner@pokolane.com',
            'password' => Hash::make('password123'),
            'role' => 'OWNER',
            'is_active' => true,
        ]);

        // Create staff user
        User::create([
            'name' => 'Staff Member',
            'email' => 'staff@pokolane.com',
            'password' => Hash::make('password123'),
            'role' => 'STAFF',
            'is_active' => true,
        ]);

        // Create categories
        $categories = [
            ['name' => 'Grill', 'description' => 'Grilled items', 'sort_order' => 1],
            ['name' => 'Fry', 'description' => 'Fried items', 'sort_order' => 2],
            ['name' => 'Soup', 'description' => 'Soup items', 'sort_order' => 3],
            ['name' => 'Rice', 'description' => 'Rice dishes', 'sort_order' => 4],
            ['name' => 'Fast Food', 'description' => 'Fast food items', 'sort_order' => 5],
            ['name' => 'Drink', 'description' => 'Beverages', 'sort_order' => 6],
            ['name' => 'Beer', 'description' => 'Alcoholic beverages', 'sort_order' => 7],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        // Create menu items for Grill
        $grillItems = [
            ['name' => 'Grilled Steak', 'description' => 'Juicy grilled steak', 'price' => 12.99, 'category_id' => 1],
            ['name' => 'Grilled Chicken', 'description' => 'Tender grilled chicken', 'price' => 10.99, 'category_id' => 1],
            ['name' => 'Grilled Fish', 'description' => 'Fresh grilled fish', 'price' => 11.99, 'category_id' => 1],
        ];

        foreach ($grillItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Fry
        $fryItems = [
            ['name' => 'Fried Chicken', 'description' => 'Crispy fried chicken', 'price' => 8.99, 'category_id' => 2],
            ['name' => 'French Fries', 'description' => 'Golden French fries', 'price' => 3.99, 'category_id' => 2],
            ['name' => 'Fried Fish', 'description' => 'Crispy fried fish', 'price' => 9.99, 'category_id' => 2],
        ];

        foreach ($fryItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Soup
        $soupItems = [
            ['name' => 'Chicken Soup', 'description' => 'Warm chicken soup', 'price' => 4.99, 'category_id' => 3],
            ['name' => 'Fish Soup', 'description' => 'Savory fish soup', 'price' => 5.99, 'category_id' => 3],
            ['name' => 'Vegetable Soup', 'description' => 'Healthy vegetable soup', 'price' => 3.99, 'category_id' => 3],
        ];

        foreach ($soupItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Rice
        $riceItems = [
            ['name' => 'Fried Rice', 'description' => 'Delicious fried rice', 'price' => 5.99, 'category_id' => 4],
            ['name' => 'Chicken Rice', 'description' => 'Rice with chicken', 'price' => 6.99, 'category_id' => 4],
            ['name' => 'Shrimp Rice', 'description' => 'Rice with shrimp', 'price' => 7.99, 'category_id' => 4],
        ];

        foreach ($riceItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Fast Food
        $fastFoodItems = [
            ['name' => 'Hamburger', 'description' => 'Classic hamburger', 'price' => 5.99, 'category_id' => 5],
            ['name' => 'Hot Dog', 'description' => 'Classic hot dog', 'price' => 4.99, 'category_id' => 5],
            ['name' => 'Pizza Slice', 'description' => 'Fresh pizza slice', 'price' => 3.99, 'category_id' => 5],
        ];

        foreach ($fastFoodItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Drink
        $drinkItems = [
            ['name' => 'Coca Cola', 'description' => '330ml Coca Cola', 'price' => 1.99, 'category_id' => 6],
            ['name' => 'Orange Juice', 'description' => 'Fresh orange juice', 'price' => 2.99, 'category_id' => 6],
            ['name' => 'Coffee', 'description' => 'Hot black coffee', 'price' => 1.99, 'category_id' => 6],
        ];

        foreach ($drinkItems as $item) {
            MenuItem::create($item);
        }

        // Create menu items for Beer
        $beerItems = [
            ['name' => 'Corona', 'description' => 'Corona Extra beer', 'price' => 3.99, 'category_id' => 7],
            ['name' => 'Heineken', 'description' => 'Heineken beer', 'price' => 3.99, 'category_id' => 7],
            ['name' => 'Tiger', 'description' => 'Tiger beer', 'price' => 3.49, 'category_id' => 7],
        ];

        foreach ($beerItems as $item) {
            MenuItem::create($item);
        }

        // Create tables with QR codes
        for ($i = 1; $i <= 10; $i++) {
            $table = RestaurantTable::create([
                'table_number' => 'T' . $i,
                'capacity' => 4,
                'status' => 'available',
                'is_active' => true,
            ]);

            // Generate QR code for each table
            $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
            $tableUrl = rtrim($frontendUrl, '/') . '/menu?table=' . $table->id;
            $table->update(['qr_code' => $tableUrl]);
        }
    }
}

<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\TableController;

// Public routes - without any session-based middleware
Route::post('/auth/login', [AuthController::class, 'login'])->withoutMiddleware('web');
Route::get('/menu/categories', [MenuController::class, 'getCategories']);
Route::get('/menu/items', [MenuController::class, 'getMenuItems']);
Route::get('/menu/items/{id}', [MenuController::class, 'getMenuItemById']);
Route::get('/tables', [TableController::class, 'getTables']);
Route::get('/tables/{id}', [TableController::class, 'getTableById']);
Route::get('/tables/{id}/qr', [TableController::class, 'getQrCode']);
Route::post('/orders', [OrderController::class, 'storeOrder']);
Route::get('/orders/{tableId}', [OrderController::class, 'getOrdersByTable']);
Route::get('/orders/detail/{id}', [OrderController::class, 'getOrderById']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/user', [AuthController::class, 'user']);

    // Menu Management (Admin only)
    Route::post('/menu/items', [MenuController::class, 'storeMenuItem']);
    Route::put('/menu/items/{id}', [MenuController::class, 'updateMenuItem']);
    Route::delete('/menu/items/{id}', [MenuController::class, 'deleteMenuItem']);
    Route::patch('/menu/items/{id}/toggle-availability', [MenuController::class, 'toggleAvailability']);

    // Order Management (Admin only)
    Route::get('/orders', [OrderController::class, 'getOrders']);
    Route::get('/orders/active', [OrderController::class, 'getActiveOrders']);
    Route::put('/orders/{id}/status', [OrderController::class, 'updateOrderStatus']);

    // Table Management (Admin only)
    Route::post('/tables', [TableController::class, 'storeTable']);
    Route::put('/tables/{id}', [TableController::class, 'updateTable']);
    Route::delete('/tables/{id}', [TableController::class, 'deleteTable']);
    Route::post('/tables/{id}/qr', [TableController::class, 'generateQrCode']);
    Route::patch('/tables/{id}/status', [TableController::class, 'updateTableStatus']);
});

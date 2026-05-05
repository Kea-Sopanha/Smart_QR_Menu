<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'POKOLANE Smart QR Menu API',
        'version' => '1.0.0',
        'docs' => 'Please use the /api routes for the REST API'
    ]);
});

Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});

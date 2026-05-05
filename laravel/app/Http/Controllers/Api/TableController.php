<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RestaurantTable;
use Illuminate\Http\Request;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class TableController extends Controller
{
    public function getTables()
    {
        $tables = RestaurantTable::where('is_active', true)
            ->orderBy('table_number')
            ->get();

        return response()->json($tables);
    }

    public function getTableById($id)
    {
        $table = RestaurantTable::with('activeOrder.items.menuItem')->find($id);

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        return response()->json($table);
    }

    public function storeTable(Request $request)
    {
        $request->validate([
            'table_number' => 'required|string|unique:tables',
            'capacity' => 'required|integer|min:1',
        ]);

        $table = RestaurantTable::create($request->all());

        // Generate QR code for table
        $this->generateQrCode($table);

        return response()->json([
            'message' => 'Table created successfully',
            'data' => $table,
        ], 201);
    }

    public function updateTable(Request $request, $id)
    {
        $table = RestaurantTable::find($id);

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        $request->validate([
            'table_number' => 'string|unique:tables,table_number,' . $id,
            'capacity' => 'integer|min:1',
            'status' => 'in:available,occupied,reserved',
        ]);

        $table->update($request->all());

        return response()->json([
            'message' => 'Table updated successfully',
            'data' => $table,
        ]);
    }

    public function deleteTable($id)
    {
        $table = RestaurantTable::find($id);

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        $table->delete();

        return response()->json(['message' => 'Table deleted successfully']);
    }

    private function getFrontendMenuUrl(RestaurantTable $table)
    {
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
        return rtrim($frontendUrl, '/') . '/menu?table=' . $table->id;
    }

    public function generateQrCode(RestaurantTable $table)
    {
        $tableUrl = $this->getFrontendMenuUrl($table);
        $table->update(['qr_code' => $tableUrl]);

        return response()->json([
            'message' => 'QR code generated successfully',
            'data' => $table,
        ]);
    }

    public function getQrCode($id)
    {
        $table = RestaurantTable::find($id);

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        if (!$table->qr_code || $this->isJson($table->qr_code)) {
            $tableUrl = $this->getFrontendMenuUrl($table);
            $table->update(['qr_code' => $tableUrl]);
        }

        $qrCode = QrCode::format('svg')
            ->size(300)
            ->generate($table->fresh()->qr_code);

        return response()->json([
            'table_id' => $table->id,
            'table_number' => $table->table_number,
            'qr_code' => (string)$qrCode,
        ]);
    }

    private function isJson($string)
    {
        json_decode($string);
        return json_last_error() === JSON_ERROR_NONE;
    }

    public function updateTableStatus($id, Request $request)
    {
        $table = RestaurantTable::find($id);

        if (!$table) {
            return response()->json(['message' => 'Table not found'], 404);
        }

        $request->validate([
            'status' => 'required|in:available,occupied,reserved',
        ]);

        $table->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Table status updated successfully',
            'data' => $table,
        ]);
    }
}

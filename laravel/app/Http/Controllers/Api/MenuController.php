<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use App\Models\Category;
use Illuminate\Http\Request;

class MenuController extends Controller
{
    public function getCategories()
    {
        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        return response()->json($categories);
    }

    public function getMenuItems($categoryId = null)
    {
        $query = MenuItem::where('is_active', true)
            ->with('category')
            ->orderBy('sort_order');

        if ($categoryId) {
            $query->where('category_id', $categoryId);
        }

        $items = $query->get();

        return response()->json($items);
    }

    public function getMenuItemById($id)
    {
        $item = MenuItem::with('category')->find($id);

        if (!$item) {
            return response()->json(['message' => 'Menu item not found'], 404);
        }

        return response()->json($item);
    }

    public function storeMenuItem(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'image_url' => 'nullable|string',
            'is_available' => 'boolean',
        ]);

        $menuItem = MenuItem::create($request->all());

        return response()->json([
            'message' => 'Menu item created successfully',
            'data' => $menuItem,
        ], 201);
    }

    public function updateMenuItem(Request $request, $id)
    {
        $menuItem = MenuItem::find($id);

        if (!$menuItem) {
            return response()->json(['message' => 'Menu item not found'], 404);
        }

        $request->validate([
            'category_id' => 'exists:categories,id',
            'name' => 'string|max:255',
            'description' => 'nullable|string',
            'price' => 'numeric|min:0',
            'image_url' => 'nullable|string',
            'is_available' => 'boolean',
        ]);

        $menuItem->update($request->all());

        return response()->json([
            'message' => 'Menu item updated successfully',
            'data' => $menuItem,
        ]);
    }

    public function deleteMenuItem($id)
    {
        $menuItem = MenuItem::find($id);

        if (!$menuItem) {
            return response()->json(['message' => 'Menu item not found'], 404);
        }

        $menuItem->delete();

        return response()->json(['message' => 'Menu item deleted successfully']);
    }

    public function toggleAvailability($id)
    {
        $menuItem = MenuItem::find($id);

        if (!$menuItem) {
            return response()->json(['message' => 'Menu item not found'], 404);
        }

        $menuItem->update(['is_available' => !$menuItem->is_available]);

        return response()->json([
            'message' => 'Availability toggled successfully',
            'data' => $menuItem,
        ]);
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\RestaurantTable;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function storeOrder(Request $request)
    {
        $request->validate([
            'table_id' => 'required|exists:tables,id',
            'items' => 'required|array',
            'items.*.menu_item_id' => 'required|exists:menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'special_requests' => 'nullable|string',
            'payment_method' => 'required|in:cash,card,online',
        ]);

        $order = Order::create([
            'table_id' => $request->table_id,
            'order_number' => Order::generateOrderNumber(),
            'status' => 'pending',
            'special_requests' => $request->special_requests,
            'payment_method' => $request->payment_method,
            'total_price' => 0,
        ]);

        $totalPrice = 0;

        foreach ($request->items as $item) {
            $itemTotal = $item['quantity'] * $item['unit_price'];
            $totalPrice += $itemTotal;

            OrderItem::create([
                'order_id' => $order->id,
                'menu_item_id' => $item['menu_item_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $itemTotal,
                'special_request' => $item['special_request'] ?? null,
            ]);
        }

        $order->update(['total_price' => $totalPrice]);

        return response()->json([
            'message' => 'Order created successfully',
            'data' => $order->load('items'),
        ], 201);
    }

    public function getOrders()
    {
        $orders = Order::with('table', 'items.menuItem')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }

    public function getOrdersByTable($tableId)
    {
        $orders = Order::where('table_id', $tableId)
            ->with('items.menuItem')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }

    public function getOrderById($id)
    {
        $order = Order::with('table', 'items.menuItem')->find($id);

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        return response()->json($order);
    }

    public function updateOrderStatus(Request $request, $id)
    {
        $order = Order::find($id);

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        $request->validate([
            'status' => 'required|in:pending,confirmed,preparing,ready,completed,cancelled',
        ]);

        $order->update(['status' => $request->status]);

        if ($request->status === 'completed') {
            $order->update(['completed_at' => now()]);
        }

        return response()->json([
            'message' => 'Order status updated successfully',
            'data' => $order,
        ]);
    }

    public function getActiveOrders()
    {
        $orders = Order::whereIn('status', ['pending', 'confirmed', 'preparing', 'ready'])
            ->with('table', 'items.menuItem')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }
}

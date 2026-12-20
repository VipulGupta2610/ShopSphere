<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        $recentOrders = Order::with(['user:id,name,email', 'items.product:id,name,image'])
            ->latest()
            ->take(6)
            ->get();

        return response()->json([
            'stats' => [
                'total_products' => Product::count(),
                'total_users' => User::count(),
                'total_orders' => Order::count(),
                'total_revenue' => (float) Order::where('status', '!=', 'cancelled')->sum('total_amount'),
            ],
            'recent_orders' => $recentOrders,
        ]);
    }

    public function orders(): JsonResponse
    {
        $orders = Order::with(['user:id,name,email', 'items.product:id,name,image'])
            ->latest()
            ->get();

        return response()->json([
            'orders' => $orders,
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])],
        ]);

        $order->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'message' => 'Order status updated successfully.',
            'order' => $order->load(['user:id,name,email', 'items.product:id,name,image']),
        ]);
    }

    public function users(): JsonResponse
    {
        $users = User::withCount('orders')
            ->latest()
            ->get(['id', 'name', 'email', 'role', 'created_at']);

        return response()->json([
            'users' => $users,
        ]);
    }
}

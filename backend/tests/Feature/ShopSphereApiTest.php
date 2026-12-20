<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShopSphereApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeder_and_public_catalog_endpoints(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('users', 2);
        $this->assertDatabaseCount('categories', 6);
        $this->assertDatabaseCount('products', 16);

        $catResponse = $this->getJson('/api/categories');
        $catResponse->assertOk()->assertJsonCount(6, 'categories');

        $prodResponse = $this->getJson('/api/products?sort=price_asc');
        $prodResponse->assertOk()->assertJsonCount(16, 'products');

        $firstProduct = Product::first();
        $this->getJson("/api/products/{$firstProduct->slug}")
            ->assertOk()
            ->assertJsonPath('product.id', $firstProduct->id);
    }

    public function test_customer_auth_and_order_checkout_reduces_stock(): void
    {
        $this->seed(DatabaseSeeder::class);

        $loginResponse = $this->postJson('/api/login', [
            'email' => 'customer@shopsphere.com',
            'password' => 'password',
        ]);
        $loginResponse->assertOk()->assertJsonStructure(['user', 'token']);
        $token = $loginResponse->json('token');

        $product = Product::first();
        $initialStock = $product->stock;

        $orderResponse = $this->withToken($token)->postJson('/api/orders', [
            'customer_name' => 'Alex Morgan',
            'phone' => '555-0100',
            'address' => '123 Main St',
            'items' => [
                ['product_id' => $product->id, 'quantity' => 2],
            ],
        ]);

        $orderResponse->assertCreated()
            ->assertJsonPath('order.status', 'pending')
            ->assertJsonPath('order.items.0.quantity', 2);

        $this->assertEquals($initialStock - 2, $product->fresh()->stock);

        $this->withToken($token)->getJson('/api/orders')
            ->assertOk()
            ->assertJsonCount(2, 'orders');

        // Customer cannot access admin dashboard
        $this->withToken($token)->getJson('/api/admin/dashboard')
            ->assertForbidden();
    }

    public function test_admin_can_manage_products_categories_and_orders(): void
    {
        $this->seed(DatabaseSeeder::class);

        $adminLogin = $this->postJson('/api/login', [
            'email' => 'admin@shopsphere.com',
            'password' => 'password',
        ]);
        $adminLogin->assertOk();
        $token = $adminLogin->json('token');

        $this->withToken($token)->getJson('/api/admin/dashboard')
            ->assertOk()
            ->assertJsonPath('stats.total_products', 16)
            ->assertJsonPath('stats.total_users', 2);

        $catRes = $this->withToken($token)->postJson('/api/admin/categories', [
            'name' => 'Gaming',
        ]);
        $catRes->assertCreated()->assertJsonPath('category.slug', 'gaming');
        $catId = $catRes->json('category.id');

        $prodRes = $this->withToken($token)->postJson('/api/admin/products', [
            'category_id' => $catId,
            'name' => 'Pro Gaming Mouse',
            'description' => 'Ultra-lightweight wireless mouse.',
            'price' => 89.99,
            'stock' => 12,
        ]);
        $prodRes->assertCreated()->assertJsonPath('product.name', 'Pro Gaming Mouse');
    }
}

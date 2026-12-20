<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@shopsphere.com'],
            [
                'name' => 'ShopSphere Admin',
                'password' => Hash::make('password'),
                'role' => 'admin',
            ]
        );

        $customer = User::updateOrCreate(
            ['email' => 'customer@shopsphere.com'],
            [
                'name' => 'Alex Morgan',
                'password' => Hash::make('password'),
                'role' => 'customer',
            ]
        );

        $categoryNames = [
            'Electronics',
            'Fashion',
            'Home & Living',
            'Sports & Fitness',
            'Accessories',
            'Beauty & Care',
        ];

        $categories = [];
        foreach ($categoryNames as $name) {
            $categories[$name] = Category::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name]
            );
        }

        $productsData = [
            [
                'category' => 'Electronics',
                'name' => 'Aura Pro Wireless Headphones',
                'description' => 'Active noise-canceling over-ear headphones with 40-hour battery life, plush memory foam earcups, and crystal-clear spatial audio.',
                'price' => 199.99,
                'stock' => 24,
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Electronics',
                'name' => 'Pulse Series 9 Smart Watch',
                'description' => 'AMOLED fitness & health smartwatch featuring heart-rate monitoring, GPS tracking, sleep insights, and 7-day battery endurance.',
                'price' => 249.00,
                'stock' => 18,
                'image' => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Electronics',
                'name' => 'Lumina Mechanical Keyboard',
                'description' => 'Compact 75% wireless mechanical keyboard with hot-swappable tactile switches, aluminum frame, and customizable white backlighting.',
                'price' => 129.50,
                'stock' => 30,
                'image' => 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Electronics',
                'name' => 'Echo Mini Bluetooth Speaker',
                'description' => 'Portable waterproof speaker delivering 360-degree rich bass and crisp highs for indoor and outdoor listening.',
                'price' => 79.99,
                'stock' => 42,
                'image' => 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Fashion',
                'name' => 'Velocity Urban Running Sneakers',
                'description' => 'Lightweight breathable knit running shoes engineered with responsive foam cushioning for daily miles and street style.',
                'price' => 118.00,
                'stock' => 35,
                'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Fashion',
                'name' => 'Nordic Wool Blend Overcoat',
                'description' => 'Tailored mid-length overcoat crafted from brushed Italian wool blend for timeless warmth and effortless layering.',
                'price' => 215.00,
                'stock' => 14,
                'image' => 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Fashion',
                'name' => 'Essential Organic Cotton Hoodie',
                'description' => 'Heavyweight 400gsm organic cotton fleece hoodie with relaxed drop-shoulder fit and double-lined hood.',
                'price' => 68.00,
                'stock' => 50,
                'image' => 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Home & Living',
                'name' => 'Minimalist Ceramic Table Lamp',
                'description' => 'Matte stoneware base paired with a warm linen drum shade that casts a soft, inviting glow across bedrooms and studies.',
                'price' => 89.00,
                'stock' => 20,
                'image' => 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Home & Living',
                'name' => 'Artisan Pour-Over Coffee Set',
                'description' => 'Borosilicate glass carafe with precision stainless steel dripper for clean, aromatic morning brews.',
                'price' => 54.00,
                'stock' => 28,
                'image' => 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Home & Living',
                'name' => 'Scandi Velvet Accent Chair',
                'description' => 'Ergonomic curved backrest upholstered in stain-resistant indigo velvet on solid oak legs.',
                'price' => 289.00,
                'stock' => 9,
                'image' => 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Sports & Fitness',
                'name' => 'ProGrip Natural Rubber Yoga Mat',
                'description' => 'Extra-thick 5mm non-slip alignment yoga mat made from sustainably harvested tree rubber.',
                'price' => 64.00,
                'stock' => 40,
                'image' => 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Sports & Fitness',
                'name' => 'HydroSteel Insulated Bottle 32oz',
                'description' => 'Double-wall vacuum-insulated stainless steel bottle that keeps drinks ice-cold for 24 hours.',
                'price' => 34.99,
                'stock' => 65,
                'image' => 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Accessories',
                'name' => 'Voyager Leather Weekender Bag',
                'description' => 'Full-grain vegetable-tanned leather duffle with padded laptop compartment and brass hardware.',
                'price' => 185.00,
                'stock' => 15,
                'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Accessories',
                'name' => 'Solstice Polarized Sunglasses',
                'description' => 'Handcrafted acetate frames with UV400 polarized lenses for glare-free clarity.',
                'price' => 95.00,
                'stock' => 32,
                'image' => 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Beauty & Care',
                'name' => 'Botanical Glow Vitamin C Serum',
                'description' => 'Brightening daily facial serum formulated with 15% stabilized Vitamin C, hyaluronic acid, and rosehip extract.',
                'price' => 46.00,
                'stock' => 48,
                'image' => 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'category' => 'Beauty & Care',
                'name' => 'Cedar & Bergamot Eau de Parfum',
                'description' => 'Modern unisex fragrance blending crisp Italian bergamot, warm cedarwood, and white musk.',
                'price' => 112.00,
                'stock' => 22,
                'image' => 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
            ],
        ];

        $createdProducts = [];
        foreach ($productsData as $item) {
            $slug = Str::slug($item['name']);
            $createdProducts[] = Product::updateOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categories[$item['category']]->id,
                    'name' => $item['name'],
                    'description' => $item['description'],
                    'price' => $item['price'],
                    'stock' => $item['stock'],
                    'image' => $item['image'],
                ]
            );
        }

        // Seed a sample order for the demo customer if none exist yet
        if (Order::count() === 0 && count($createdProducts) >= 2) {
            $p1 = $createdProducts[0];
            $p2 = $createdProducts[4];

            $order = Order::create([
                'user_id' => $customer->id,
                'customer_name' => $customer->name,
                'total_amount' => round($p1->price + $p2->price, 2),
                'address' => '742 Evergreen Terrace, Suite 4B, Austin, TX 78701',
                'phone' => '+1 (512) 555-0194',
                'status' => 'delivered',
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $p1->id,
                'quantity' => 1,
                'price' => $p1->price,
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $p2->id,
                'quantity' => 1,
                'price' => $p2->price,
            ]);
        }
    }
}

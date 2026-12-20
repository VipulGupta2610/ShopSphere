import { Link } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, Truck, Headphones } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">ShopSphere</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Curated modern essentials across electronics, fashion, home living, and lifestyle—delivered fast with trusted quality.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-indigo-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?sort=bestselling" className="hover:text-indigo-400 transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/products?sort=newest" className="hover:text-indigo-400 transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-indigo-400 transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Account</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/login" className="hover:text-indigo-400 transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-indigo-400 transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-indigo-400 transition-colors">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Why ShopSphere</h3>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Truck className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Fast, trackable nationwide delivery</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Secure Sanctum-protected checkout</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Headphones className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Dedicated customer support</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Laravel REST API</p>
        </div>
      </div>
    </footer>
  );
}

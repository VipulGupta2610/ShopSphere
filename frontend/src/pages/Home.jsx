import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Award, Tag } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [trending, setTrending] = useState([]);
  const [bestSelling, setBestSelling] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [catRes, trendRes, bestRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?sort=newest&limit=4'),
          api.get('/products?sort=bestselling&limit=4'),
        ]);
        setCategories(catRes.data.categories || []);
        setTrending(trendRes.data.products || []);
        setBestSelling(bestRes.data.products || []);
      } catch {
        // Handled cleanly with empty states
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              New Season Collection 2026
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Elevate Your Everyday with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
                ShopSphere
              </span>
            </h1>
            <p className="text-indigo-100/90 text-base sm:text-lg max-w-xl leading-relaxed">
              Discover curated electronics, timeless apparel, and modern home essentials designed for quality, comfort, and style.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-indigo-950 font-semibold text-sm hover:bg-indigo-50 transition-colors shadow-lg"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products?sort=bestselling"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
              >
                Explore Best Sellers
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80"
                alt="ShopSphere Featured Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingSpinner label="Loading storefront..." />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-14">
          {/* Featured Categories */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Featured Categories</h2>
                <p className="text-sm text-slate-500 mt-1">Browse collections tailored to your lifestyle</p>
              </div>
              <Link
                to="/products"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md transition-all text-center flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors flex items-center justify-center">
                    <Tag className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-sm text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {cat.name}
                  </span>
                  <span className="text-xs text-slate-400">
                    {cat.products_count ?? 0} items
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Trending Products */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Trending Products</h2>
                  <p className="text-sm text-slate-500">Fresh arrivals customers are loving right now</p>
                </div>
              </div>
              <Link
                to="/products?sort=newest"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
              >
                See more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Promotional Banner */}
          <section className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="space-y-2 max-w-xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                Limited Time Offer
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Free Express Shipping on Orders Over $100
              </h3>
              <p className="text-indigo-100 text-sm sm:text-base">
                Upgrade your setup with our latest tech and home collections—fast delivery straight to your door.
              </p>
            </div>
            <Link
              to="/products"
              className="shrink-0 px-6 py-3.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-colors shadow"
            >
              Start Shopping
            </Link>
          </section>

          {/* Best-Selling Products */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <Award className="w-6 h-6 text-purple-600" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Best-Selling Products</h2>
                  <p className="text-sm text-slate-500">Top-rated picks chosen by our community</p>
                </div>
              </div>
              <Link
                to="/products?sort=bestselling"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
              >
                Shop all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSelling.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

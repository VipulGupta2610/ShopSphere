import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock <= 0) {
      showError('This product is currently out of stock.');
      return;
    }
    addToCart(product, 1);
    showSuccess(`${product.name} added to cart.`);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200 flex flex-col">
      <Link to={`/products/${product.slug || product.id}`} className="relative block aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          src={product.image_url || FALLBACK_IMAGE}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.stock <= 0 && (
          <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Out of Stock
          </span>
        )}
        {product.category?.name && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-indigo-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.category.name}
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link
          to={`/products/${product.slug || product.id}`}
          className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-1"
        >
          {product.name}
        </Link>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div>
            <span className="text-lg font-bold text-slate-900">${Number(product.price).toFixed(2)}</span>
            <p className="text-xs text-slate-400">
              {product.stock > 0 ? `${product.stock} in stock` : 'Unavailable'}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

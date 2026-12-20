import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Calendar, MapPin, Phone } from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusStyles = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped: 'bg-purple-50 text-purple-700 border-purple-200',
  delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders')
      .then((res) => setOrders(res.data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading your orders..." />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>
        <p className="text-sm text-slate-500 mt-1">Track your order status and purchase history</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800">No orders yet</h3>
          <p className="text-sm text-slate-500 mt-1 mb-5">
            Once you place an order, you can track its progress here.
          </p>
          <Link
            to="/products"
            className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div>
                    <span className="text-xs text-slate-500 block">Order ID</span>
                    <span className="font-bold text-slate-900">#{order.id}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Placed On</span>
                    <span className="font-medium text-slate-700 inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Total</span>
                    <span className="font-bold text-indigo-600">
                      ${Number(order.total_amount).toFixed(2)}
                    </span>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${
                    statusStyles[order.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="divide-y divide-slate-100">
                  {order.items?.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        {item.product?.image_url && (
                          <img
                            src={item.product.image_url}
                            alt={item.product?.name}
                            className="w-12 h-12 rounded-xl object-cover bg-slate-100"
                          />
                        )}
                        <div>
                          <p className="font-semibold text-sm text-slate-900">
                            {item.product?.name || `Product #${item.product_id}`}
                          </p>
                          <p className="text-xs text-slate-500">
                            Qty: {item.quantity} &times; ${Number(item.price).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <span className="font-semibold text-sm text-slate-900">
                        ${(item.quantity * Number(item.price)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-6 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {order.address}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {order.phone}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

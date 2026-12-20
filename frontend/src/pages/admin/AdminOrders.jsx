import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    api
      .get('/admin/orders')
      .then((res) => setOrders(res.data.orders || []))
      .catch((err) => showError(getErrorMessage(err, 'Failed to load orders.')))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { data } = await api.patch(`/admin/orders/${orderId}/status`, {
        status: newStatus,
      });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      showSuccess(`Order #${orderId} updated to ${newStatus}.`);
    } catch (err) {
      showError(getErrorMessage(err, 'Failed to update status.'));
    }
  };

  if (loading) return <LoadingSpinner label="Loading customer orders..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Customer Orders</h1>
        <p className="text-sm text-slate-500 mt-1">Review orders and update fulfillment status</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 font-semibold">Order</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Items</th>
                <th className="px-6 py-3 font-semibold">Delivery</th>
                <th className="px-6 py-3 font-semibold">Total</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No orders placed yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70 align-top">
                    <td className="px-6 py-4 font-bold text-slate-900">
                      #{order.id}
                      <span className="block text-xs font-normal text-slate-400 mt-0.5">
                        {new Date(order.created_at).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">
                        {order.customer_name || order.user?.name}
                      </p>
                      <p className="text-xs text-slate-500">{order.user?.email}</p>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600 space-y-1">
                      {order.items?.map((item) => (
                        <div key={item.id}>
                          {item.quantity}&times; {item.product?.name || `#${item.product_id}`}
                        </div>
                      ))}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600 max-w-[220px]">
                      <p>{order.phone}</p>
                      <p className="text-slate-500 line-clamp-2">{order.address}</p>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      ${Number(order.total_amount).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold capitalize bg-white focus:outline-none focus:border-indigo-500"
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

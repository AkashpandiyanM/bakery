import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaClipboardList, FaSearch } from 'react-icons/fa';
import api from '../utils/api';

const STATUSES = ['all', 'PENDING', 'CONFIRMED', 'PROCESSING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];

const STATUS_STYLES = {
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/40 dark:text-yellow-300',
  CONFIRMED: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-900/40 dark:text-indigo-300',
  PROCESSING: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300',
  OUT_FOR_DELIVERY: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300',
  DELIVERED: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300',
  CANCELLED: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/40 dark:text-red-300',
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/40 dark:text-yellow-300',
  confirmed: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-900/40 dark:text-indigo-300',
  processing: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300',
  preparing: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300',
  ready: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300',
  out_for_delivery: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300',
  delivered: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300',
  cancelled: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/40 dark:text-red-300',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? `?status=${filter}` : '';
      const res = await api.get(`/orders/admin/all${params}`);
      setOrders(res.data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      await api.put(`/orders/admin/${orderId}/status`, { status: newStatus });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o)));
      setSuccess(`Order status updated to "${newStatus}"!`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update order status');
      setTimeout(() => setError(''), 3000);
    } finally {
      setUpdating(null);
    }
  };

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    const mainItem = o.orderItems?.[0] || {};
    const bName = o.birthdayPersonName || mainItem.birthdayPersonName || '';
    return (
      o._id.toLowerCase().includes(q) ||
      (o.user?.name || '').toLowerCase().includes(q) ||
      (o.user?.email || '').toLowerCase().includes(q) ||
      bName.toLowerCase().includes(q)
    );
  });

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-black dark:text-white">
            👨‍💼 Admin Birthday & Bakery Orders
          </h1>
          <p className="text-sm font-bold text-gray-800 dark:text-amber-300">
            {orders.length} total orders recorded
          </p>
        </div>
        <Link to="/admin" className="rounded-full border border-amber-300 bg-white px-5 py-2 text-sm font-extrabold text-black hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-200 transition shadow-sm">
          ← Dashboard
        </Link>
      </div>

      {success && (
        <div className="rounded-xl border border-green-500/40 bg-green-100 px-4 py-3 text-sm font-extrabold text-green-900 shadow">
          ✅ {success}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-500/40 bg-red-100 px-4 py-3 text-sm font-extrabold text-red-900 shadow">
          ⚠️ {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full border px-4 py-2 text-xs font-black uppercase tracking-wider transition ${
              filter === s
                ? 'border-amber-500 bg-amber-500 text-white shadow-md'
                : 'border-amber-300 bg-white text-black hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-200'
            }`}
          >
            {s === 'all' ? 'All' : s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-amber-200 bg-white/90 dark:bg-[#1a0f08] dark:border-amber-900/40 p-12 text-center flex flex-col items-center gap-3 shadow-xl">
          <FaClipboardList className="text-5xl text-amber-500" />
          <p className="text-xl font-black text-black dark:text-white">No orders found</p>
          <p className="text-xs font-semibold text-gray-700 dark:text-amber-300/80">No customer orders matching the selected filter status.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-amber-100 dark:divide-amber-900/30">
              <thead className="bg-amber-100/70 dark:bg-amber-900/40">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Order ID</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Customer Name</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Cake Name</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Birthday Person</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Age & Bday Date</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Delivery Schedule</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Amount</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Payment Status</th>
                  <th className="px-4 py-3.5 text-left text-xs font-black uppercase tracking-widest text-black dark:text-amber-200">Order Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100 dark:divide-amber-900/20 text-xs">
                {filtered.map((order) => {
                  const mainItem = order.orderItems?.[0] || {};
                  const bPerson = order.birthdayPersonName || mainItem.birthdayPersonName || 'N/A';
                  const bAge = order.birthdayAge || mainItem.birthdayAge || 'N/A';
                  const bDate = order.birthdayDate || mainItem.birthdayDate || 'N/A';
                  const delDate = order.deliveryDate || mainItem.deliveryDate || 'N/A';
                  const delTime = order.deliveryTime || mainItem.deliveryTime || 'N/A';
                  const cakeTitle = mainItem.name || 'Artisan Cake';

                  return (
                    <tr key={order._id} className="transition hover:bg-amber-50/50 dark:hover:bg-amber-900/10">
                      <td className="px-4 py-4">
                        <p className="font-mono text-xs font-black text-black dark:text-amber-100">
                          #ORD{order._id.toString().slice(-6).toUpperCase()}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-black dark:text-amber-100">
                          {order.shippingAddress?.name || order.user?.name || 'Customer'}
                        </p>
                        <p className="text-[11px] font-semibold text-gray-600 dark:text-amber-400">
                          {order.shippingAddress?.phone || order.user?.phone || order.user?.email || ''}
                        </p>
                      </td>
                      <td className="px-4 py-4 font-bold text-black dark:text-amber-200 max-w-[140px]">
                        {cakeTitle}
                      </td>
                      <td className="px-4 py-4 font-extrabold text-pink-600 dark:text-pink-400">
                        {bPerson}
                      </td>
                      <td className="px-4 py-4 text-black dark:text-amber-200">
                        <p className="font-bold">Age: {bAge}</p>
                        <p className="text-[11px] text-gray-600 dark:text-slate-400">{bDate}</p>
                      </td>
                      <td className="px-4 py-4 text-black dark:text-amber-200">
                        <p className="font-bold">{delDate}</p>
                        <p className="text-[11px] text-gray-600 dark:text-slate-400">{delTime}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-black text-black dark:text-amber-300 text-sm">₹{order.totalPrice}</p>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          order.isPaid
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300'
                        }`}>
                          {order.isPaid ? 'PAID' : `PENDING (${order.paymentMethod?.toUpperCase() || 'COD'})`}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {updating === order._id ? (
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
                        ) : (
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            className={`rounded-full border px-3 py-1 text-xs font-extrabold outline-none cursor-pointer transition ${STATUS_STYLES[order.status] || ''}`}
                          >
                            {STATUSES.filter((s) => s !== 'all').map((s) => (
                              <option key={s} value={s}>
                                {s.replace(/_/g, ' ')}
                              </option>
                            ))}
                          </select>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminOrders;

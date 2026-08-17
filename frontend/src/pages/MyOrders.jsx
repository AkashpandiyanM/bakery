import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaCheckCircle, FaClock, FaTruck, FaTimes, FaUndo } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import api from '../utils/api';

const STATUS_MAP = {
  pending: { label: 'Pending', icon: FaClock, color: 'text-yellow-700 bg-yellow-100 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-300' },
  confirmed: { label: 'Confirmed', icon: FaCheckCircle, color: 'text-indigo-700 bg-indigo-100 border-indigo-300 dark:bg-indigo-900/30 dark:text-indigo-300' },
  preparing: { label: 'Preparing', icon: FaShoppingBag, color: 'text-amber-700 bg-amber-100 border-amber-300 dark:bg-amber-900/30 dark:text-amber-300' },
  ready: { label: 'Ready', icon: FaCheckCircle, color: 'text-emerald-700 bg-emerald-100 border-emerald-300 dark:bg-emerald-900/30 dark:text-emerald-300' },
  out_for_delivery: { label: 'Out for Delivery', icon: FaTruck, color: 'text-blue-700 bg-blue-100 border-blue-300 dark:bg-blue-900/30 dark:text-blue-300' },
  delivered: { label: 'Delivered', icon: FaCheckCircle, color: 'text-green-700 bg-green-100 border-green-300 dark:bg-green-900/30 dark:text-green-300' },
  cancelled: { label: 'Cancelled', icon: FaTimes, color: 'text-red-700 bg-red-100 border-red-300 dark:bg-red-900/30 dark:text-red-300' },
  returned: { label: 'Returned', icon: FaUndo, color: 'text-purple-700 bg-purple-100 border-purple-300 dark:bg-purple-900/30 dark:text-purple-300' },
};

const StatusBadge = ({ status }) => {
  const { label, icon: Icon, color } = STATUS_MAP[status] || STATUS_MAP.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black uppercase tracking-wider ${color}`}>
      <Icon className="text-xs" /> {label}
    </span>
  );
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(orderId);
    try {
      await api.put(`/orders/${orderId}/cancel`);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: 'cancelled' } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel order');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center py-12 px-4">
        <div className="rounded-3xl border border-amber-200 bg-white/90 dark:bg-[#1a0f08] dark:border-amber-900/40 p-8 md:p-12 shadow-xl backdrop-blur-md max-w-md w-full flex flex-col items-center">
          <div className="rounded-full bg-amber-500/15 p-5 text-amber-600 dark:text-amber-400 mb-2">
            <GiCupcake className="text-6xl text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="text-3xl font-black text-black dark:text-white mt-2">
            No orders yet!
          </h1>
          <p className="mt-2 text-sm font-bold text-gray-800 dark:text-amber-200/90">
            Your placed orders will appear here
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition-all hover:scale-105 hover:shadow-amber-500/30"
          >
            <FaShoppingBag /> Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-8 py-4">
      <div>
        <h1 className="text-4xl font-black text-black dark:text-white">📋 My Orders</h1>
        <p className="mt-2 text-sm font-semibold text-gray-800 dark:text-amber-300">
          {orders.length} order{orders.length !== 1 ? 's' : ''} placed
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/30 bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-300">
          ⚠️ {error}
        </div>
      )}

      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order._id}
            className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]"
          >
            {/* Order Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-amber-50 pb-4 dark:border-amber-900/30">
              <div>
                <p className="text-xs text-amber-600/60 dark:text-amber-400/60 font-mono">
                  #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-amber-600/50 dark:text-amber-400/50 mt-0.5">
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit', month: 'short', year: 'numeric',
                  })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={order.status} />
                <span className="text-lg font-extrabold text-amber-700 dark:text-amber-300">
                  ₹{order.totalPrice}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="mt-4 space-y-2">
              {order.orderItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">{item.name}</p>
                    <p className="text-xs text-amber-600/60 dark:text-amber-400/60">
                      Qty: {item.quantity} × ₹{item.price}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Address, Delivery Schedule & Actions */}
            <div className="mt-4 border-t border-amber-100/60 pt-3 dark:border-amber-900/30 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-gray-800 dark:text-amber-300 font-semibold space-y-0.5">
                {order.shippingAddress && (
                  <p>
                    📍 <strong>Delivery Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city} {order.shippingAddress.zip ? `- ${order.shippingAddress.zip}` : ''}
                  </p>
                )}
                {order.deliveryDate && (
                  <p className="text-amber-700 dark:text-amber-400 font-bold">
                    📅 <strong>Scheduled Delivery:</strong> {order.deliveryDate} ({order.deliveryTime || 'Standard Slot'})
                  </p>
                )}
              </div>
              {['pending', 'confirmed', 'preparing'].includes(order.status) && (
                <button
                  onClick={() => handleCancel(order._id)}
                  disabled={cancelling === order._id}
                  className="rounded-full border border-red-400 bg-red-100 px-4 py-1.5 text-xs font-black text-red-900 shadow transition hover:bg-red-200 disabled:opacity-60"
                >
                  {cancelling === order._id ? 'Cancelling...' : '✕ Cancel Order'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyOrders;

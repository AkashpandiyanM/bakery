import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBoxOpen, FaClipboardList, FaUsers, FaRupeeSign,
  FaChartBar, FaCog, FaArrowRight, FaPlus, FaBell, FaUserCheck, FaSignInAlt, FaLaptop,
} from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const StatCard = ({ label, value, icon: Icon, color, badge }) => (
  <div className={`relative rounded-2xl border p-6 shadow-sm ${color}`}>
    {badge > 0 && (
      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-black text-white shadow-md animate-pulse">
        {badge}
      </span>
    )}
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold opacity-70">{label}</p>
        <p className="mt-2 text-4xl font-extrabold">{value}</p>
      </div>
      <div className="rounded-2xl bg-white/20 p-4">
        <Icon className="text-2xl" />
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [userNotifications, setUserNotifications] = useState([]);
  const [loginActivities, setLoginActivities] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, ordersRes, notifRes, loginRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/orders/admin/all'),
          api.get('/notifications/admin'),
          api.get('/login-activity/admin'),
        ]);
        setSummary(summaryRes.data);
        setRecentOrders(ordersRes.data.slice(0, 5));
        setUserNotifications(notifRes.data.notifications || []);
        setUnreadCount(notifRes.data.unreadCount || 0);
        setLoginActivities(loginRes.data.activities || []);
      } catch (err) {
        console.error('Admin dashboard error:', err);
        setSummary({ revenue: 0, orders: 0, users: 0, products: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    returned: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-3 shadow-lg">
              <GiCupcake className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-amber-900 dark:text-amber-100">
                Admin Dashboard
              </h1>
              <p className="text-sm text-amber-700/60 dark:text-amber-400/60">
                Welcome back, <strong>{user?.name}</strong>! Here's your store overview.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/login-activity"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400 bg-purple-100/80 px-5 py-2.5 text-sm font-bold text-purple-900 shadow transition hover:bg-purple-200 dark:border-purple-700 dark:bg-purple-900/40 dark:text-purple-100"
          >
            <FaSignInAlt className="text-purple-600 dark:text-purple-400" /> Login Activity
          </Link>
          <Link
            to="/admin/notifications"
            className="relative inline-flex items-center gap-2 rounded-full border border-amber-400 bg-amber-100/80 px-5 py-2.5 text-sm font-bold text-amber-900 shadow transition hover:bg-amber-200 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100"
          >
            <FaBell className="text-amber-600 dark:text-amber-400" /> User Alerts
            {unreadCount > 0 && (
              <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-black text-white">
                {unreadCount}
              </span>
            )}
          </Link>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:scale-105"
          >
            <FaPlus /> Add Product
          </Link>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-2.5 text-sm font-bold text-amber-700 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300"
          >
            <FaClipboardList /> Orders
          </Link>
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-amber-100 dark:bg-amber-900/20" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Revenue"
            value={`₹${(summary?.revenue || 0).toLocaleString('en-IN')}`}
            icon={FaRupeeSign}
            color="bg-gradient-to-br from-amber-400 to-orange-500 text-white border-transparent"
          />
          <StatCard
            label="Total Orders"
            value={summary?.orders || 0}
            icon={FaClipboardList}
            color="bg-gradient-to-br from-blue-400 to-blue-600 text-white border-transparent"
          />
          <StatCard
            label="Customers"
            value={summary?.users || 0}
            icon={FaUsers}
            color="bg-gradient-to-br from-green-400 to-emerald-600 text-white border-transparent"
          />
          <StatCard
            label="Unread User Alerts"
            value={unreadCount}
            icon={FaBell}
            color="bg-gradient-to-br from-purple-500 to-violet-600 text-white border-transparent"
            badge={unreadCount}
          />
        </div>
      )}

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: '/admin/login-activity', icon: FaSignInAlt, label: 'Login Activity', desc: 'Track user authentications', color: 'from-purple-600 to-indigo-600' },
          { to: '/admin/notifications', icon: FaBell, label: 'User Notifications', desc: 'New account registrations', color: 'from-amber-500 to-orange-500', badge: unreadCount },
          { to: '/admin/products', icon: FaBoxOpen, label: 'Manage Products', desc: 'Add, edit, or delete products', color: 'from-blue-400 to-blue-500' },
          { to: '/admin/orders', icon: FaClipboardList, label: 'Manage Orders', desc: 'View and update order status', color: 'from-green-400 to-emerald-500' },
        ].map(({ to, icon: Icon, label, desc, color, badge }) => (
          <Link
            key={to}
            to={to}
            className="group relative flex items-center gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-amber-900/30 dark:bg-[#1f1a14]"
          >
            {badge > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white animate-pulse">
                {badge}
              </span>
            )}
            <div className={`shrink-0 rounded-xl bg-gradient-to-br ${color} p-3 shadow`}>
              <Icon className="text-xl text-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-amber-900 dark:text-amber-100">{label}</p>
              <p className="text-xs text-amber-700/60 dark:text-amber-400/60">{desc}</p>
            </div>
            <FaArrowRight className="text-amber-400 transition group-hover:translate-x-1" />
          </Link>
        ))}
      </div>

      {/* User Login Activity Widget */}
      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-amber-900 dark:text-amber-100 flex items-center gap-2">
              <FaSignInAlt className="text-purple-600" /> User Login Activity
            </h2>
          </div>
          <Link to="/admin/login-activity" className="text-xs font-bold text-purple-600 hover:text-purple-800 dark:text-purple-400">
            View All Logins →
          </Link>
        </div>

        {loginActivities.length === 0 ? (
          <p className="py-8 text-center text-sm text-amber-600/50 dark:text-amber-400/50">No login activities recorded yet</p>
        ) : (
          <div className="space-y-3">
            {loginActivities.slice(0, 4).map((act) => (
              <div
                key={act._id}
                className="flex items-center justify-between rounded-xl bg-purple-50/50 p-3.5 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-500/20 p-2 text-purple-600 dark:text-purple-400">
                    <FaLaptop />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-amber-900 dark:text-amber-100">
                      {act.userName} <span className="text-[11px] font-normal text-amber-600/70">({act.userEmail})</span>
                    </p>
                    <p className="text-[11px] text-amber-700/70 dark:text-amber-400/70">
                      {act.deviceInfo} · IP: {act.ipAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300">
                    {new Date(act.loginAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                  </span>
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[10px] font-bold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                    ● Success
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New User Registrations Widget */}
      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-amber-900 dark:text-amber-100">New User Registrations</h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-white">
                {unreadCount} unread
              </span>
            )}
          </div>
          <Link to="/admin/notifications" className="text-xs font-bold text-amber-600 hover:text-amber-800 dark:text-amber-400">
            View All Notifications →
          </Link>
        </div>

        {userNotifications.length === 0 ? (
          <p className="py-8 text-center text-sm text-amber-600/50 dark:text-amber-400/50">No user notifications yet</p>
        ) : (
          <div className="space-y-3">
            {userNotifications.slice(0, 4).map((notif) => (
              <div
                key={notif._id}
                className={`flex items-center justify-between rounded-xl p-3.5 transition ${
                  notif.read
                    ? 'bg-amber-50/40 dark:bg-amber-900/10'
                    : 'bg-amber-100/70 border-l-4 border-amber-500 dark:bg-amber-900/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-amber-500/20 p-2 text-amber-600 dark:text-amber-400">
                    <FaUserCheck />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-amber-900 dark:text-amber-100">
                      {notif.data?.name || notif.title}
                    </p>
                    <p className="text-xs text-amber-700/70 dark:text-amber-400/70">
                      {notif.data?.email || notif.message} · {notif.data?.phone || 'No Phone'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-amber-600/60 dark:text-amber-400/60">
                    {new Date(notif.createdAt).toLocaleDateString('en-IN')}
                  </span>
                  <Link
                    to="/admin/notifications"
                    className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-bold text-white hover:bg-amber-600 transition"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-amber-900 dark:text-amber-100">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs font-bold text-amber-600 hover:text-amber-800 dark:text-amber-400">
            View All →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="py-8 text-center text-sm text-amber-600/50 dark:text-amber-400/50">No orders yet</p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order._id} className="flex items-center justify-between rounded-xl bg-amber-50/50 px-4 py-3 dark:bg-amber-900/10">
                <div>
                  <p className="font-mono text-xs font-bold text-amber-900 dark:text-amber-100">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-amber-600/60 dark:text-amber-400/60">
                    {order.user?.name || 'Customer'} · {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_COLORS[order.status] || ''}`}>
                    {order.status}
                  </span>
                  <span className="font-bold text-amber-700 dark:text-amber-300">₹{order.totalPrice}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;

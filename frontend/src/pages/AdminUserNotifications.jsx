import { useEffect, useState } from 'react';
import {
  FaBell, FaCheckDouble, FaUserCheck, FaEnvelope, FaPhone,
  FaCalendarAlt, FaTimes, FaUserShield, FaExternalLinkAlt, FaSearch,
} from 'react-icons/fa';
import api from '../utils/api';

const AdminUserNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'read'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications/admin');
      setNotifications(res.data.notifications || []);
      setUnreadCount(res.data.unreadCount || 0);
    } catch (err) {
      console.error('Failed to fetch admin notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((item) => (item._id === id ? { ...item, read: true } : item))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put('/notifications/admin/read-all');
      setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  const handleOpenUserProfile = async (notif) => {
    const userId = notif.data?.userId || notif.user;
    // Mark as read when opening notification
    if (!notif.read) {
      handleMarkAsRead(notif._id);
    }

    if (!userId) {
      setSelectedUser({
        name: notif.data?.name || 'Unknown',
        email: notif.data?.email || 'N/A',
        phone: notif.data?.phone || 'N/A',
        role: notif.data?.role || 'user',
        status: notif.data?.status || 'Active',
        createdAt: notif.data?.registeredAt || notif.createdAt,
      });
      setUserModalOpen(true);
      return;
    }

    setUserLoading(true);
    setUserModalOpen(true);
    try {
      const res = await api.get(`/users/admin/${userId}`);
      setSelectedUser(res.data);
    } catch (err) {
      console.warn('Could not fetch complete user record, fallback to notification payload data', err);
      setSelectedUser({
        _id: userId,
        name: notif.data?.name || 'User',
        email: notif.data?.email || 'N/A',
        phone: notif.data?.phone || 'N/A',
        role: notif.data?.role || 'user',
        status: notif.data?.status || 'Active',
        createdAt: notif.data?.registeredAt || notif.createdAt,
      });
    } finally {
      setUserLoading(false);
    }
  };

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === 'unread' && notif.read) return false;
    if (filter === 'read' && !notif.read) return false;

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const nameMatch = notif.data?.name?.toLowerCase().includes(q);
      const emailMatch = notif.data?.email?.toLowerCase().includes(q);
      const phoneMatch = notif.data?.phone?.toLowerCase().includes(q);
      const titleMatch = notif.title?.toLowerCase().includes(q);
      return nameMatch || emailMatch || phoneMatch || titleMatch;
    }
    return true;
  });

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-6 text-white shadow-xl md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative rounded-2xl bg-white/20 p-4 backdrop-blur-md">
              <FaBell className="text-3xl" />
              {unreadCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-black shadow-lg animate-pulse">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-2xl font-black md:text-3xl">User Registration Notifications</h1>
              <p className="mt-1 text-sm text-amber-100/80">
                Monitor and manage newly registered user accounts in real time.
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-white hover:text-amber-900"
            >
              <FaCheckDouble /> Mark All As Read
            </button>
          )}
        </div>
      </div>

      {/* Controls & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'All', count: notifications.length },
            { key: 'unread', label: 'Unread', count: unreadCount },
            { key: 'read', label: 'Read', count: notifications.length - unreadCount },
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === key
                  ? 'bg-amber-500 text-white shadow'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-900/20 dark:text-amber-300'
              }`}
            >
              <span>{label}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] ${filter === key ? 'bg-white/30 text-white' : 'bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100'}`}>
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px] flex-1 max-w-md">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400 text-xs" />
          <input
            type="text"
            placeholder="Search user name, email, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-amber-200 bg-amber-50/50 py-2 pl-9 pr-4 text-xs font-semibold text-amber-900 outline-none transition focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100 dark:focus:bg-[#28221b]"
          />
        </div>
      </div>

      {/* Notifications List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-amber-100 dark:bg-amber-900/20" />
          ))}
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-amber-200 p-12 text-center dark:border-amber-800/40">
          <FaUserCheck className="mx-auto text-4xl text-amber-400/50" />
          <h3 className="mt-3 text-lg font-bold text-amber-900 dark:text-amber-100">No Notifications Found</h3>
          <p className="mt-1 text-xs text-amber-700/60 dark:text-amber-400/60">
            {filter === 'unread' ? 'You have read all user registration alerts!' : 'No matching registration notifications.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotifications.map((notif) => {
            const userData = notif.data || {};
            const registeredDate = notif.createdAt ? new Date(notif.createdAt).toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            }) : 'N/A';

            return (
              <div
                key={notif._id}
                className={`relative rounded-2xl border p-5 transition-all duration-200 shadow-sm hover:shadow-md ${
                  notif.read
                    ? 'border-amber-100 bg-white dark:border-amber-900/30 dark:bg-[#1f1a14]'
                    : 'border-amber-400/60 bg-gradient-to-r from-amber-50/90 to-orange-50/60 dark:border-amber-600/50 dark:from-amber-950/40 dark:to-orange-950/20'
                }`}
              >
                {!notif.read && (
                  <span className="absolute right-4 top-4 h-3 w-3 rounded-full bg-amber-500 animate-ping" />
                )}

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="rounded-xl bg-amber-500/20 p-2 text-amber-600 dark:text-amber-400">
                        <FaUserCheck className="text-lg" />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-amber-900 dark:text-amber-100 text-base">
                          {notif.title || 'New User Registered'}
                        </h3>
                        <p className="text-xs text-amber-700/70 dark:text-amber-400/70 font-medium">
                          {notif.message}
                        </p>
                      </div>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 text-xs">
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-semibold">
                        <span className="text-amber-500">👤 Name:</span>
                        <span>{userData.name || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-semibold">
                        <FaEnvelope className="text-amber-500 shrink-0" />
                        <span className="truncate">{userData.email || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-semibold">
                        <FaPhone className="text-amber-500 shrink-0" />
                        <span>{userData.phone || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-700/70 dark:text-amber-400/70">
                        <FaCalendarAlt className="text-amber-500 shrink-0" />
                        <span>{registeredDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-[11px] font-extrabold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                      ● Active
                    </span>

                    <button
                      onClick={() => handleOpenUserProfile(notif)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-amber-600 hover:scale-105"
                    >
                      <FaExternalLinkAlt /> View Profile
                    </button>

                    {!notif.read && (
                      <button
                        onClick={() => handleMarkAsRead(notif._id)}
                        className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-amber-700 shadow-sm transition hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                        title="Mark as Read"
                      >
                        Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* User Profile Modal */}
      {userModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl border border-amber-200 bg-white p-6 shadow-2xl dark:border-amber-900/40 dark:bg-[#1c1712]">
            <div className="flex items-center justify-between border-b border-amber-100 pb-4 dark:border-amber-900/30">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-amber-500/20 p-3 text-amber-600 dark:text-amber-400">
                  <FaUserShield className="text-2xl" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-amber-900 dark:text-amber-100">
                    User Profile Details
                  </h2>
                  <p className="text-xs text-amber-700/60 dark:text-amber-400/60">
                    Full user registration specifications
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUserModalOpen(false)}
                className="rounded-full bg-amber-100 p-2 text-amber-800 transition hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-300"
              >
                <FaTimes />
              </button>
            </div>

            {userLoading ? (
              <div className="py-12 text-center space-y-3">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Loading user profile...</p>
              </div>
            ) : selectedUser ? (
              <div className="mt-5 space-y-4">
                {/* Avatar Banner */}
                <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-4 text-white shadow">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 font-black text-2xl uppercase">
                    {selectedUser.name ? selectedUser.name.charAt(0) : 'U'}
                  </div>
                  <div>
                    <h3 className="text-lg font-black">{selectedUser.name}</h3>
                    <p className="text-xs text-amber-100">{selectedUser.email}</p>
                    <span className="mt-1 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Role: {selectedUser.role || 'user'}
                    </span>
                  </div>
                </div>

                {/* Info Fields */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-amber-50/70 p-3 dark:bg-amber-900/10">
                    <p className="text-amber-600/70 dark:text-amber-400/70 font-semibold">User ID</p>
                    <p className="font-mono font-bold text-amber-950 dark:text-amber-100 truncate mt-0.5">
                      {selectedUser._id || 'N/A'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-3 dark:bg-amber-900/10">
                    <p className="text-amber-600/70 dark:text-amber-400/70 font-semibold">Account Status</p>
                    <p className="font-bold text-green-600 dark:text-green-400 mt-0.5">
                      ● Active
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-3 dark:bg-amber-900/10">
                    <p className="text-amber-600/70 dark:text-amber-400/70 font-semibold">Phone Number</p>
                    <p className="font-bold text-amber-950 dark:text-amber-100 mt-0.5">
                      {selectedUser.phone || 'N/A'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-3 dark:bg-amber-900/10">
                    <p className="text-amber-600/70 dark:text-amber-400/70 font-semibold">Registered Date & Time</p>
                    <p className="font-bold text-amber-950 dark:text-amber-100 mt-0.5">
                      {selectedUser.createdAt
                        ? new Date(selectedUser.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Additional Stats */}
                <div className="rounded-2xl border border-amber-100 p-4 dark:border-amber-900/30">
                  <h4 className="text-xs font-extrabold text-amber-900 dark:text-amber-100 uppercase tracking-wider mb-2">
                    Account Overview
                  </h4>
                  <div className="flex justify-between text-xs text-amber-800 dark:text-amber-300 font-semibold">
                    <span>Saved Addresses:</span>
                    <span className="font-bold">{selectedUser.addresses?.length || 0}</span>
                  </div>
                  <div className="flex justify-between text-xs text-amber-800 dark:text-amber-300 font-semibold mt-1">
                    <span>Total Orders Placed:</span>
                    <span className="font-bold">{selectedUser.orders?.length || 0}</span>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setUserModalOpen(false)}
                className="rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-bold text-white shadow transition hover:bg-amber-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminUserNotifications;

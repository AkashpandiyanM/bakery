import { useEffect, useState } from 'react';
import {
  FaSignInAlt, FaSearch, FaFilter, FaCalendarAlt,
  FaLaptop, FaCheckCircle, FaUserCheck, FaClock, FaHistory,
} from 'react-icons/fa';
import api from '../utils/api';

const AdminLoginActivity = () => {
  const [activities, setActivities] = useState([]);
  const [userSummaries, setUserSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('all'); // 'all', 'today', 'yesterday', 'last7days', 'last30days'

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const res = await api.get('/login-activity/admin', {
        params: { search, period },
      });
      setActivities(res.data.activities || []);
      setUserSummaries(res.data.userSummaries || []);
    } catch (err) {
      console.error('Failed to load login activities:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [period]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchActivities();
  };

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 p-6 text-white shadow-xl md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/20 p-4 backdrop-blur-md">
              <FaSignInAlt className="text-3xl" />
            </div>
            <div>
              <h1 className="text-2xl font-black md:text-3xl">User Login Activity</h1>
              <p className="mt-1 text-sm text-purple-100/80">
                Track user authentication events, devices, and total login history in real time.
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center backdrop-blur-md">
            <p className="text-xs uppercase font-extrabold text-purple-200">Total Logins Recorded</p>
            <p className="text-2xl font-black">{activities.length}</p>
          </div>
        </div>
      </div>

      {/* Controls: Search & Date Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
        {/* Date Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Time' },
            { key: 'today', label: 'Today' },
            { key: 'yesterday', label: 'Yesterday' },
            { key: 'last7days', label: 'Last 7 Days' },
            { key: 'last30days', label: 'Last 30 Days' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setPeriod(key)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                period === key
                  ? 'bg-purple-600 text-white shadow'
                  : 'bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-900/20 dark:text-amber-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative min-w-[240px] flex-1 max-w-md">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400 text-xs" />
          <input
            type="text"
            placeholder="Search by user name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-amber-200 bg-amber-50/50 py-2 pl-9 pr-4 text-xs font-semibold text-amber-900 outline-none transition focus:border-purple-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100 dark:focus:bg-[#28221b]"
          />
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Main Login Activity Data Table */}
        <div className="space-y-4 lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
            <div className="border-b border-amber-100 px-6 py-4 dark:border-amber-900/30 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-amber-900 dark:text-amber-100 flex items-center gap-2">
                <FaHistory className="text-purple-500" /> Recent User Logins
              </h2>
              <span className="text-xs font-semibold text-amber-700/60 dark:text-amber-400/60">
                Showing {activities.length} entries
              </span>
            </div>

            {loading ? (
              <div className="p-8 space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 animate-pulse rounded-xl bg-amber-100 dark:bg-amber-900/20" />
                ))}
              </div>
            ) : activities.length === 0 ? (
              <div className="p-12 text-center">
                <FaSignInAlt className="mx-auto text-4xl text-amber-400/40" />
                <p className="mt-3 text-base font-bold text-amber-900 dark:text-amber-100">No Login Activity Found</p>
                <p className="mt-1 text-xs text-amber-700/60 dark:text-amber-400/60">
                  Try clearing your search query or selecting a different date period.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-amber-50/70 text-amber-900 uppercase font-extrabold tracking-wider dark:bg-amber-900/20 dark:text-amber-200">
                    <tr>
                      <th className="px-6 py-3.5">User Name</th>
                      <th className="px-6 py-3.5">Email</th>
                      <th className="px-6 py-3.5">Login Date & Time</th>
                      <th className="px-6 py-3.5">Device / Browser</th>
                      <th className="px-6 py-3.5">IP Address</th>
                      <th className="px-6 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100/60 dark:divide-amber-900/30">
                    {activities.map((act) => {
                      const loginDateObj = act.loginAt ? new Date(act.loginAt) : new Date();
                      const dateStr = loginDateObj.toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric',
                      });
                      const timeStr = loginDateObj.toLocaleTimeString('en-US', {
                        hour: 'numeric', minute: '2-digit', hour12: true,
                      });

                      return (
                        <tr key={act._id} className="hover:bg-amber-50/50 transition dark:hover:bg-amber-900/10">
                          <td className="px-6 py-4 font-bold text-amber-950 dark:text-amber-100">
                            {act.userName}
                          </td>
                          <td className="px-6 py-4 text-amber-800 dark:text-amber-300 font-medium">
                            {act.userEmail}
                          </td>
                          <td className="px-6 py-4 text-amber-900 dark:text-amber-200">
                            <div className="font-semibold">{dateStr}</div>
                            <div className="text-[11px] text-amber-600/70 dark:text-amber-400/60">{timeStr}</div>
                          </td>
                          <td className="px-6 py-4 text-amber-800 dark:text-amber-300">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100/60 px-2.5 py-1 font-medium text-amber-900 dark:bg-amber-900/30 dark:text-amber-200">
                              <FaLaptop className="text-amber-600" /> {act.deviceInfo}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-mono text-[11px] text-amber-700 dark:text-amber-400">
                            {act.ipAddress}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 font-bold text-green-700 dark:bg-green-900/30 dark:text-green-300">
                              <FaCheckCircle className="text-[10px]" /> {act.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Total Logins Count Summary per User */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
            <h2 className="text-base font-extrabold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
              <FaUserCheck className="text-purple-500" /> Total User Logins
            </h2>
            <p className="text-xs text-amber-700/60 dark:text-amber-400/60 mb-4">
              Aggregate login frequency per registered user account:
            </p>

            {userSummaries.length === 0 ? (
              <p className="py-4 text-center text-xs text-amber-600/50">No login stats available</p>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {userSummaries.map((u, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl bg-amber-50/60 p-3 dark:bg-amber-900/10 text-xs"
                  >
                    <div>
                      <p className="font-extrabold text-amber-950 dark:text-amber-100">{u.name}</p>
                      <p className="text-[11px] text-amber-600/70 dark:text-amber-400/70 truncate max-w-[150px]">
                        {u.email}
                      </p>
                    </div>
                    <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-black text-white shadow">
                      {u.totalLogins} {u.totalLogins === 1 ? 'login' : 'logins'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminLoginActivity;

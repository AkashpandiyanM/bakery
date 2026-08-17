import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GiCupcake } from 'react-icons/gi';
import {
  FaHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaUserPlus,
  FaSignInAlt,
  FaSignOutAlt,
  FaUserCircle,
  FaUserShield,
  FaClipboardList,
  FaBell,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Categories', path: '/categories' },
  { label: 'Products', path: '/products' },
  { label: 'Offers', path: '/offers' },
  { label: 'Contact', path: '/contact' },
];

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout, cartCount } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [adminUnreadCount, setAdminUnreadCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isAdmin) {
      api.get('/notifications/admin')
        .then((res) => setAdminUnreadCount(res.data.unreadCount || 0))
        .catch((err) => console.warn('Header admin notif error:', err.message));
    }
  }, [isAdmin]);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#120d0a]/95 shadow-2xl backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#120d0a]/90 via-[#120d0a]/75 to-transparent backdrop-blur-md py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-2xl font-extrabold text-white transition-all duration-300 hover:text-[#FFD700] shrink-0"
        >
          <GiCupcake className="text-3xl text-[#FFD700] transition-transform duration-300 group-hover:scale-110" />
          <span className="tracking-tight font-serif text-white group-hover:text-[#FFD700]">
            Akash Sweets
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 lg:gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative text-xs lg:text-sm uppercase tracking-wider py-1 transition-all duration-300 ${
                  isActive ? 'text-[#FFD700] font-bold' : 'text-white hover:text-[#FFD700] font-medium'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2.5px] bg-[#FFD700] rounded-full transition-all duration-300 ${
                      isActive ? 'w-full shadow-[0_0_8px_#FFD700]' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden items-center gap-3 lg:gap-4 md:flex">
          {/* Admin Notifications Shortcut */}
          {isAdmin && (
            <Link
              to="/admin/notifications"
              className="relative p-2 rounded-full bg-white/10 hover:bg-[#FFD700]/20 transition-all text-white hover:text-[#FFD700]"
              title="User Registration Notifications"
            >
              <FaBell className="text-base" />
              {adminUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white animate-pulse">
                  {adminUnreadCount}
                </span>
              )}
            </Link>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="group relative flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:text-[#FFD700]"
            title="Cart"
          >
            <div className="relative p-2 rounded-full bg-white/10 group-hover:bg-[#FFD700]/20 transition-all duration-300">
              <FaShoppingBag className="text-sm text-white group-hover:text-[#FFD700] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFD700] text-[10px] font-extrabold text-black">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden xl:inline">Cart</span>
          </Link>

          <div className="h-5 w-[1px] bg-white/20 hidden xl:block" />

          {isAuthenticated ? (
            /* Logged-in user menu */
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFD700] transition-all hover:bg-[#FFD700] hover:text-black"
              >
                <FaUserCircle />
                <span className="max-w-[100px] truncate">{user?.name}</span>
                {isAdmin && adminUnreadCount > 0 && (
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                )}
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-[#1a0e07]/95 shadow-2xl backdrop-blur-xl py-2 z-50">
                  {isAdmin && (
                    <>
                      <Link
                        to="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-amber-300 hover:bg-white/5 transition"
                      >
                        <FaUserShield /> Admin Dashboard
                      </Link>
                      <Link
                        to="/admin/login-activity"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-purple-300 hover:bg-white/5 transition"
                      >
                        <FaSignInAlt /> Login Activity
                      </Link>
                      <Link
                        to="/admin/notifications"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-amber-400 hover:bg-white/5 transition"
                      >
                        <div className="flex items-center gap-3">
                          <FaBell /> User Notifications
                        </div>
                        {adminUnreadCount > 0 && (
                          <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-black text-white">
                            {adminUnreadCount}
                          </span>
                        )}
                      </Link>
                      <Link
                        to="/admin/products"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-amber-200/80 hover:bg-white/5 transition"
                      >
                        <FaClipboardList /> Manage Products
                      </Link>
                      <Link
                        to="/admin/orders"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-amber-200/80 hover:bg-white/5 transition"
                      >
                        <FaClipboardList /> View Orders
                      </Link>
                      <div className="my-1 h-px bg-white/10" />
                    </>
                  )}
                  <Link
                    to="/my-orders"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:bg-white/5 transition"
                  >
                    <FaClipboardList /> My Orders
                  </Link>
                  <div className="my-1 h-px bg-white/10" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/10 transition"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Guest buttons */
            <>
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 lg:px-4 lg:py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#FFD700] hover:bg-[#FFD700] hover:text-black shadow-sm"
              >
                <FaSignInAlt className="text-xs" /> Login
              </Link>
              <Link
                to="/auth/register"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD700] px-4 py-1.5 lg:py-2 text-xs font-extrabold uppercase tracking-wider text-black transition-all duration-300 hover:bg-white hover:text-black shadow-md hover:scale-105"
              >
                <FaUserPlus className="text-xs" /> Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2.5 md:hidden">
          <Link to="/cart" className="relative p-2 text-white hover:text-[#FFD700]" title="Cart">
            <FaShoppingBag className="text-xl text-[#FFD700]" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full bg-white/10 p-2.5 text-white transition hover:bg-[#FFD700] hover:text-black"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-fade-in border-t border-white/10 bg-[#120d0a]/98 px-6 py-6 backdrop-blur-2xl shadow-2xl space-y-4">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between py-2 text-sm uppercase tracking-wider border-b border-white/5 transition-all duration-300 ${
                    isActive ? 'text-[#FFD700] font-extrabold' : 'text-white hover:text-[#FFD700] font-medium'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Mobile User Section */}
            {isAuthenticated ? (
              <div className="pt-2 space-y-2">
                <p className="text-xs text-white/40 uppercase tracking-widest">Signed in as <strong className="text-[#FFD700]">{user?.name}</strong></p>
                <Link to="/my-orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition">
                  <FaClipboardList /> My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/20 transition">
                    <FaUserShield /> Admin Panel
                  </Link>
                )}
                <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/20 transition">
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link to="/auth/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white text-center transition hover:bg-white hover:text-black">
                  <FaSignInAlt /> Login
                </Link>
                <Link to="/auth/register" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-[#FFD700] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-black text-center transition hover:bg-white shadow-md">
                  <FaUserPlus /> Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}

      {/* Close user menu on outside click */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </header>
  );
};

export default Header;

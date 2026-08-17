import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash, FaUserPlus } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const InputField = ({ id, label, name, type = 'text', placeholder, icon: Icon, value, onChange, right }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
      {label}
    </label>
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFD700]/60" />
      <input
        id={id}
        type={type}
        name={name}
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-11 text-sm text-white placeholder-white/30 outline-none transition focus:border-[#FFD700]/60 focus:ring-2 focus:ring-[#FFD700]/20"
      />
      {right && <div className="absolute right-4 top-1/2 -translate-y-1/2">{right}</div>}
    </div>
  </div>
);

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      const res = await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      setSuccessMessage(res.data.message || '🎉 Account created successfully! Welcome to Akash Sweets.');
      setTimeout(() => {
        login(res.data);
        navigate(returnTo, { replace: true });
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0e07] via-[#2d1a0e] to-[#1a0e07] px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 text-2xl font-extrabold text-white">
            <GiCupcake className="text-3xl text-[#FFD700]" />
            <span className="font-serif text-[#FFD700]">Akash Sweets</span>
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-white">Create Account 🎂</h1>
          <p className="mt-1.5 text-sm text-white/60">Join us for exclusive offers and easy ordering</p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          {successMessage && (
            <div className="mb-5 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-200 shadow">
              {successMessage}
            </div>
          )}
          {error && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              id="reg-name"
              label="Full Name"
              name="name"
              placeholder="Your full name"
              icon={FaUser}
              value={form.name}
              onChange={handleChange}
            />
            <InputField
              id="reg-email"
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              icon={FaEnvelope}
              value={form.email}
              onChange={handleChange}
            />
            <InputField
              id="reg-phone"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              icon={FaPhone}
              value={form.phone}
              onChange={handleChange}
            />

            <div>
              <label htmlFor="reg-password" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFD700]/60" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-11 text-sm text-white placeholder-white/30 outline-none transition focus:border-[#FFD700]/60 focus:ring-2 focus:ring-[#FFD700]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="reg-confirm-password" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
                Confirm Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFD700]/60" />
                <input
                  id="reg-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  required
                  placeholder="Repeat your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none transition focus:border-[#FFD700]/60 focus:ring-2 focus:ring-[#FFD700]/20"
                />
              </div>
            </div>

            <p className="text-xs text-white/50 pt-1 flex items-center gap-1.5">
              ✉️ Order confirmations & receipts will be sent to your email.
            </p>

            <button
              id="register-submit-btn"
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] py-3 text-sm font-extrabold uppercase tracking-wider text-black shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
              ) : (
                <FaUserPlus />
              )}
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-white/50">
            Already have an account?{' '}
            <Link to="/auth/login" state={{ from: location.state?.from }} className="font-bold text-[#FFD700] hover:text-amber-300 transition">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
